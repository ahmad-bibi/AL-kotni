<?php

namespace App\Controllers;
use App\Core\BaseController;


class UserController extends BaseController
{
    public function profile()
    {
        $this->success([
            'user_id' => $this->userId(),
            'role' => $this->userRole()
        ]);

        
    }
    
}