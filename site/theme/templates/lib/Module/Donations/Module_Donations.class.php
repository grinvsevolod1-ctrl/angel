<?php

class Module_Donations extends Module {

	const SHOP_ID = 454102;
	const SECRET_KEY = 'live_1LILmv_9NoptUx0fdxKKmCmElB9rFObvlqXE7UDqVZQ';

	protected $client;

	public static function client(){
		$client = new \YooKassa\Client();
		$client->setAuth(self::SHOP_ID, self::SECRET_KEY);
		return $client;
	}

	public function action_pay(){
		if(!$paymentType = app()->post('payment_type')) throw new ActionException('Выберите способ оплаты');
		if(!$value = app()->post('value', 'int')) throw new ActionException('Выберите сумму пожертвования');

		$daily = app()->post('daily', 'int');
		$anonymously = app()->post('anonymously', 'int');

		$name = $email = null;
		if(!$anonymously){
			if(!$name = app()->post('name')) throw new ActionException('Введите Ваше имя');
			if(!$email = app()->post('email')) throw new ActionException('Введите Ваш Email');
		}

		$message = app()->post('message');
        $percent = app()->post('percent');

		$invoice = Builder::createNewObject('invoices');
		$invoice->payment_type = $paymentType;
		$invoice->value = $invoice->total = $value;
		$invoice->daily = $daily;
		$invoice->anonymously = $anonymously;
		$invoice->name = $name;
		$invoice->email = $email;
		$invoice->message = $message;
        if($percent) $invoice->percent = $percent;
		$invoice->status = 'new';

        $ym = app()->post('ym', 'int');
        if(!$ym && isset($_COOKIE['_ym_uid'])) {
            $ym = $_COOKIE['_ym_uid'];
        }

        if (app()->post('group1') == 'option2'){
            $childrenCt = 0;
            if(app()->post('child', 'int')){
                $invoice->child = app()->post('child', 'int');
                $childrenCt++;
            }
            if(app()->post('kids', 'array', 'int')){
                $childrenCt += count(app()->post('kids', 'array', 'int'));
                $invoice->children = app()->post('kids', 'array', 'int');
            }
            if($childrenCt) $invoice->total = $value * $childrenCt;
        }
        else {
            $invoice->child = app()->post('child', 'int');
            if($percent) $invoice->total = ($value * $percent / 100) + $value;
        }


		$invoice->forceSet('item_id', 34); //для отображения в модуле

		$invoice->save();

		if($email) app()->subscribe->addSubscriber($email);

		$redirectHref = $this->registerInvoice($invoice, $ym);
		if(!$redirectHref) throw new ActionException('Ошибка при регистрации платежа');

		die(json_encode([
			'result' => true,
			'href' => $redirectHref,
//			'target' => '_blank',
			'message' => 'Сейчас вы будете переведены на страницу оплаты'
		]));
	}

	public function registerInvoice($invoice, $ym = null){
		if(!$invoice) throw new CoolException('Счет отсутствует');

//		k('/donations/answer?id='.$invoice->id.'&h='.$invoice->hashMark);
		$client = self::client();
		try {
			$idempotenceKey = uniqid('', true);
			$response = $client->createPayment(
				[
					'amount' => [
						'value' => $invoice->total,
						'currency' => 'RUB',
					],
					'confirmation' => [
						'type' => 'redirect',
						'locale' => 'ru_RU',
                        'return_url' => '//'.app()->domain.'/thank-you?donate=' . $invoice->total . '&order_id=' . $invoice->id,
					],
					'capture' => true,
					'description' => 'Заказ №'.$invoice->id,
					'metadata' => [
						'orderNumber' => $invoice->id,
                        'yandex_client_id' => $ym ?? null,
                        'order_id' => $invoice->id
					],
					'receipt' => [
//						'customer' => [
//							'full_name' => 'Ivanov Ivan Ivanovich',
//							'email' => 'email@email.ru',
//							'phone' => '79211234567',
//							'inn' => '6321341814'
//						],
//						'items' => [
//							[
//								'description' => 'Переносное зарядное устройство Хувей',
//								'quantity' => '1.00',
//								'amount' => [
//									'value' => 1000,
//									'currency' => 'RUB'
//								],
//								'vat_code' => '2',
//								'payment_mode' => 'full_payment',
//								'payment_subject' => 'commodity',
//								'country_of_origin_code' => 'CN',
//								'product_code' => '44 4D 01 00 21 FA 41 00 23 05 41 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 12 00 AB 00',
//								'customs_declaration_number' => '10714040/140917/0090376',
//								'excise' => '20.00',
//								'supplier' => [
//									'name' => 'string',
//									'phone' => 'string',
//									'inn' => 'string'
//								]
//							],
//						]
					]
				],
				$idempotenceKey
			);

			//получаем confirmationUrl для дальнейшего редиректа
			$confirmationUrl = $response->getConfirmation()->getConfirmationUrl();
			$paymentId = $response->getId();

			if($confirmationUrl && $paymentId){
				$invoice->ym_payment_id = $paymentId;
				$invoice->status = 'pending';
				$invoice->save();
			}

			return $confirmationUrl;
		} catch (\Exception $e) {
			throw new ActionException($e->getMessage());
		}

		return false;
	}


	//for cron
	public static function checkPayments(){
		$invoices = Site::clone('invoices')->where('ctime', GMT - 86400, '>')
		->where('status', 'pending')
		->whereNotNull('ym_payment_id')
		->get();

		if(!$invoices) return false;

		foreach ($invoices as $key => $invoice) {
			$apiStatus = self::checkInvoicePayment($invoice);
		}

		return true;
	}

	public static function checkInvoicePayment($invoice){
		if(!$invoice) return false;

		$client = self::client();
		$paymentId = $invoice->ym_payment_id;
		try {
			$response = $client->getPaymentInfo($paymentId);
			$status = $response->getStatus();

			if($status == 'succeeded'){
				$invoice->status = 'paid';
				$invoice->save();

				$invoice->createIncomes(); //создадим позицию для вывода в пожертвованиях если оплачено

			}elseif($status == 'canceled'){
				$invoice->status = 'rejected';
				$invoice->save();
			}

			return $status;
		} catch (\Exception $e) {
			DBG::log(DBG_ERROR, 'Module_Donations::checkInvoicePayment error: '.$e->getMessage());
		}

		return false;
	}

	public function route_answer(){
		$id = app()->get('id', 'int');
		$hash = app()->get('hash');
		if(!$id || !$hash) throw new Error404Exception();

		$invoice = Site::clone('invoices')->byId($id);
		if($invoice->hashMark != $hash)  throw new Error404Exception();

		$apiStatus = self::checkInvoicePayment($invoice);

		//вывод сообщения
		if($apiStatus == 'pending') {
			$this->itemData['html'] = '<h1>Статус заказа</h1><p>Ожидает оплаты покупателем</p>';
		}else if($apiStatus == 'succeeded' || $apiStatus == 'waiting_for_capture'){
			$this->itemData['html'] = '<h1>Спасибо за заказ</h1><p>Оплата получена</p>';
		}else if($apiStatus == 'canceled'){
			$this->itemData['html'] = '<h1>Ошибка</h1><p>Оплата не принята</p>';
		}else{
			$this->itemData['html'] = '<h1>Ошибка</h1><p>Неизвестный статус заказа</p>';
		}

		return true;
	}

	public function getItemsStatic(){
		return Site::clone('incomes')->limit(50)->get();
	}

//	public function route_test(){
//		$invoice = Site::clone('invoices')->byId(528);
//		$invoice->createIncomes();
////		$this->registerInvoice($invoice);
////		self::checkPayments();
//	}

}
