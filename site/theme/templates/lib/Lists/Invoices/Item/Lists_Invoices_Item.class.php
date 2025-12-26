<?php

class Lists_Invoices_Item extends Lists_Item { 

	public function getTitle(){
		$arr = [];
		if($this->anonymously){
			$arr[] = 'Анонимно';
		}else{
			$arr[] = $this->name;
		}
		$arr[] = 'на сумму '.$this->value;
		$arr[] = 'в '.date('d.m.Y H:i:s', $this->ctime);
		
		return implode(', ', $arr);
	}
	
	public function getIncomeTitle(){
		if($this->anonymously) return 'Аноним';
		return mb_substr($this->name, 0,3).'*******';
	}
	
	//для проверки в ссылке ответа от эквайера
	public function getHashMark(){
		return md5($this->ctime.'_'.$this->id);
	}
	
	//для создания всей пачки пожертвований (с учетом нескольких детей)
	public function createIncomes(){
		$childrenArr = [];
		if($this->child) $childrenArr[] = $this->child;
		if($this->children) $childrenArr = array_merge($childrenArr, explode(', ', $this->children));
		
		if($childrenArr){
			foreach ($childrenArr as $key => $childTitle) {
				$this->createIncome('Помощь для ребёнка "'.$childTitle.'"');
			}
		}else{
			$this->createIncome();
		}
	}
	
	//для созданий одного пожертвования
	public function createIncome($target = false){
		if(!$target) $target = 'Финансирование фонда';
		
		$income = Builder::createNewObject('incomes');
		$income->invoice_id = $this->id;
		$income->title = $this->incomeTitle;
		$income->target = $target;
		$income->date = GMT;
		$income->value = $this->value;
		$income->message = $this->message;
		$income->forceSet('item_id', 34); //для отображения в модуле
		
		$income->save();
		return $income;
	}
}
