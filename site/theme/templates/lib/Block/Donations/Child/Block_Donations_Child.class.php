<?php

class Block_Donations_Child extends Block { 
	public function getChild() {
		return Site::clone('helps')->where('collected < needs')->get();
	}
}
