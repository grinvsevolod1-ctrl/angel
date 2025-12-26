<?php

class Block_Index_Articles extends Block { 
	public function getArticles() {
		return Site::clone('articles')->limit(3)->get();
	}
}
