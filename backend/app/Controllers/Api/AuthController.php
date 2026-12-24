<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use CodeIgniter\HTTP\ResponseInterface;

class AuthController extends BaseController
{
    /**
     * Mengambil info user yang ter-autentikasi.
     * 
     * @param \CodeIgniter\Shield\Entities\User $user Entitas user
     */
    private function getUsernameInfos($user)
    {
        return [
            "id"        => $user->id,
            "username"  => $user->username,
            "email"     => $user->email,
        ];
    }

    /**
     * Menangani proses percobaan login.
     * 
     * POST /api/login
     */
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
            "user"      => $this->getUsernameInfos($user),
        ]);
    }

    /**
     * Mengambil informasi user yang ter-autentikasi saat ini.
     * 
     * GET /api/me
     */
    public function currentlyAuthenticated()
    {
        $user = auth()->user();
        if (is_null($user)) {
            return $this->response->setStatusCode(401)->setJSON([
                "status"    => 'error',
                "err_code"  => 'NOT_AUTHENTICATED',
                "message"   => 'Sesi login tidak valid atau telah kedaluwarsa',
            ]);
        }
        return $this->response->setJSON($this->getUsernameInfos($user));
    }
}
