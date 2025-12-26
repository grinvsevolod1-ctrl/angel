<?php

class Block_Index_About extends Block { 
	public function getStatistic() {
		return Site::clone('statistic')->get();
	}
}
