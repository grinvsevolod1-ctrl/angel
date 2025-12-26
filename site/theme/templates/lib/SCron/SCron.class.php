<?php

class SCron extends Cron {

	public function hook_init(){
		parent::hook_init();

		$minute = $this->_minute;
		$hour = $this->_hour;

//		$this->_queue[] = ['SCron', 'clearExpiredOrders'];

		if ($minute % 10 == 0) {
			$this->_queue[] = ['Module_Donations', 'checkPayments'];
		}

	}


//	public static function clearExpiredOrders(){
//		$orders = Site::clone('orders')->where('date',0)->limit(0)->get();
//		
//		foreach ($orders as $key => $it) {
//			if((GMT - $it->ctime) > 60*60){
//				$it->delete();
//			}
//		}
//		
//		return true;
//	}
}
