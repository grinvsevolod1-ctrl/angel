<?php

class Lists_Helps extends Lists { 

    private $_completed = false;


    public function hook_pre_render() {


        if(!$this->_completed) {
            $this->where('collected < needs');
        } else {
            $this->where('collected = needs');
        }

        parent::hook_pre_render();

    }



    public function route_complete() {
        $this->_completed = true;

    }

    public function getIsComplete() {
        return $this->_completed;
    }
}
