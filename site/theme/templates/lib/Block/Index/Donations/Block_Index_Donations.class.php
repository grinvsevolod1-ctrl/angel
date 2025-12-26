<?php

class Block_Index_Donations extends Block {
	public function getDonations() {

		return Site::clone('incomes')->limit(15)->get();
	}
}
