<?php

class Block_Index_News extends Block { 
	public function getNewsStatic() {
		return Site::clone('news')->limit(2)->get();
	}
}
