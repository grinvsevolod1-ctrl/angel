<?php

class Block_Index_Children extends Block { 
	public function getHelps() {
		return Site::clone('helps')->where('collected < needs')->limit(6)->get();
	}
}
