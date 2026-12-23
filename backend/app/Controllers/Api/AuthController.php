<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class AuthController extends BaseController
{
    public function loginAttempt(): ResponseInterface
    {
        $json = $this->request->getJSON(true);
        $rules = [
            "username" => 'required|max_length[254]|valid_email',
        ];
        if (! $this->validate($rules)) {
            return $this->response->setStatusCode(401)->setJSON([
                "status"    => 'error',
                "err_code"  => 'VALIDATION_ERROR',
                "message"   => 'Periksa kembali kredensial Anda!',
                "errors"    => $this->validator->getErrors(),
            ]);
        }
        $credentials = [
            "email"     => $json['username'],
            "password"  => $json['password'],
        ];
        $result = auth()->attempt($credentials);
        if (! $result->isOK()) {
            return $this->response->setStatusCode(401)->setJSON([
                "status"    => 'error',
                "err_code"  => 'BAD_ATTEMPT',
                "message"   => $result->reason(),
            ]);
        }
        $user = $result->extraInfo();
        return $this->response->setJSON([
            "status"    => 'success',
            "message"   => 'Login berhasil',
            "user"      => [
                "id"        => $user->id,
                "username"  => $user->username,
                "email"     => $user->email,
            ]
        ]);
    }
}
