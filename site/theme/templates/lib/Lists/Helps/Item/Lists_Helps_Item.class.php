<?php

class Lists_Helps_Item extends Lists_Item { 
	public function getPercentsCollected() {
		if( !$this->collected ) return;
		if( !$this->needs ) return;
		return round($this->collected / $this->needs * 100);
	}
	public function getPercentsNeeds() {
		if( !$this->percentsCollected ) return;
		return 100 - $this->percentsCollected;
	}

    public function getIsComplete() {
        return ($this->needs > 0 && $this->needs == $this->collected);
    }

	public function getNews() {
		return Site::clone('news')->where('child', $this->id)->get();
	}

    public function getAgeStatic() {
        if(!$this->birthday) return '';

        $ageInSeconds = GMT - $this->birthday;

        // Переводим секунды в годы
        return floor($ageInSeconds / (365.25 * 24 * 60 * 60)); // Учитываем високосные годы
    }
}
