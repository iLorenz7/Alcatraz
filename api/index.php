<?php

session_start();

if (!isset($_SESSION['VermelhosFugiram'])) {
    $_SESSION['VermelhosFugiram'] = 0;
}

if (!isset($_SESSION['AzuisFugiram'])) {
    $_SESSION['AzuisFugiram'] = 0;
}


$fugiu = false;
$ganhou = "Nenhum";

$vermelho = $_SESSION['VermelhosFugiram'];
$azul = $_SESSION['AzuisFugiram'];

if ($_POST['selecionarPrisioneiro0'] == "true") {
    if ($_POST['xIndex0'] != 8) {
        die(json_encode([
            'erro' => true,
            'descricaoErro' => 'MOVIMENTO INVÁLIDO: Ao colocar um novo prisioneiro no tabuleiro, ele deve começar na primeira linha!',
        ]));
    } else if ($_POST['status'] != 0) {
        die(json_encode([
            'erro' => true,
            'descricaoErro' => 'MOVIMENTO INVÁLIDO: Ao mover um prisioneiro, ele deve se dirigir a uma casa vazia!',
        ]));
    } {
        die(json_encode([
            'erro' => false,
            'ganhou' => $ganhou,
            'vermelhoPoint' => $vermelho,
            'azulPoint' => $azul
        ]));
    }
} else {
    if ($_POST['xIndex0'] != $_POST['xCalled0'] && $_POST['yIndex0'] != $_POST['yCalled0']) {
        die(json_encode([
            'erro' => true,
            'descricaoErro' => 'MOVIMENTO INVÁLIDO: Só é permitido movimentar-se na horizontal ou na vertical!',
        ]));
    } else if ($_POST['status'] != 0) {
        die(json_encode([
            'erro' => true,
            'descricaoErro' => 'MOVIMENTO INVÁLIDO: Só é permitido movimentar-se na horizontal ou na vertical!',
        ]));
    } else {
        for ($n = 0; $n <= 8; $n++) {
            if (isset($_POST['statusN'.$n])) {
                if ($_POST['statusN'.$n] == -1) {
                    die(json_encode([
                        'erro' => true,
                        'descricaoErro' => 'MOVIMENTO INVÁLIDO: Não é permitido atravessar uma casa com um um policial!',
                    ]));
                }
            }
        }
        $diferenceX = $_POST['xCalled0'] - $_POST['xIndex0'];
        $diferenceY = $_POST['yCalled0'] - $_POST['yIndex0'];

        if ($diferenceY == 0) {
            if ($diferenceX < 0) {
                $andar = -$diferenceX;
            } else {
                $andar = $diferenceX; 
            }
        } else {
            if ($diferenceY < 0) {
                $andar = -$diferenceY;
            } else {
                $andar = $diferenceY;
            }
        }

        if (isset($_POST['yPolice0'])) {
            if ($_POST['yPolice0'] < $_POST['yIndex0']) {
                $yNewPolice = $_POST['yPolice0'] + $andar;
                if ($yNewPolice > $_POST['yIndex0']) {
                    $yNewPolice = $_POST['yIndex0'];
                }
            } else {
                $yNewPolice = $_POST['yPolice0'] - $andar;
                if ($yNewPolice < $_POST['yIndex0']) {
                    $yNewPolice = $_POST['yIndex0'];
                }
            }
            if ($_POST['xIndex0'] == 0 && $_POST['yIndex0'] >= 2 && $_POST['yIndex0'] <= 6) {
                if ($_POST['ordem0'] == "red") {
                    $_SESSION['VermelhosFugiram']++;
                } else {
                    $_SESSION['AzuisFugiram']++;
                }
                $fugiu = true;
            } else if ($_POST['xIndex0'] == 1 && $_POST['yIndex0'] >= 3 && $_POST['yIndex0'] <= 5) {
                if ($_POST['ordem0'] == "red") {
                    $_SESSION['VermelhosFugiram']++;
                } else {
                    $_SESSION['AzuisFugiram']++;
                }
                $fugiu = true;
            } else if ($_POST['xIndex0'] == 2 && $_POST['yIndex0'] == 4) {
                if ($_POST['ordem0'] == "red") {
                    $_SESSION['VermelhosFugiram']++;
                } else {
                    $_SESSION['AzuisFugiram']++;
                }
                $fugiu = true;
            }
            $vermelho = $_SESSION['VermelhosFugiram'];
            $azul = $_SESSION['AzuisFugiram'];
            if ($_SESSION['VermelhosFugiram'] == 3 || $_SESSION['AzuisFugiram'] == 3) {
                $ganhou = $_POST['ordem0'];
                
                session_destroy();
            }
            die(json_encode([
                'erro' => false,
                'yNewPolice' => $yNewPolice,
                'fugiu' => $fugiu,
                'ganhou' => $ganhou,
                'vermelhoPoint' => $vermelho,
                'azulPoint' => $azul
            ]));
        } 
        else {
            die(json_encode([
                'erro' => false,
                'ganhou' => $ganhou,
                'vermelhoPoint' => $vermelho,
                'azulPoint' => $azul
            ]));
        }
    } 
}