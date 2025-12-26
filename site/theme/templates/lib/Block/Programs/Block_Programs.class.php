<?php

class Block_Programs extends Block { 
	public function getPrograms() {
		return Site::clone('programs')->get();
	}
}
