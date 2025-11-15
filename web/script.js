const $id = (id) => document.getElementById(id)
const $cl = (cl) => document.getElementsByClassName(cl)
const $qs = (qs) => document.querySelector(qs)
const $cr = (cr) => document.createElement(cr)


const tabuleiro = $id('tabuleiro')
const i = $cl('prisioneiro')
const bodyy = document.body

async function reiniciar() {
    const fetchReset = await fetch("../api/iniciar.php")
}

reiniciar()

let ordem = 'red'
    let chamarPrisioneiro = false
    let selecionarPrisioneiro = false
    let gameOn = true


    let tab = [];

    for (let x = 0; x <= 8; x++) {
        tab.push([])
        const tabX = $cr('tr')
        tabX.className = "tabela"
        tabuleiro.appendChild(tabX)
        for (y = 0; y <= 8; y++) {
            tab[x].push({
                'x': x,
                'y': y,
                'status': 0
            }
            )
            const tabY = $cr('td')
            tabX.appendChild(tabY)
            const i = $cr('i')
            tabY.appendChild(i)
            i.className = `fa-solid fa-face-tired X${x}Y${y} X${x} Y${y} index`
            if (x == 0 && y >= 2 && y <= 6) {
                tabY.style.backgroundColor = 'rgb(0, 191, 255)'
                i.classList.toggle('light')
            } else if (x == 1 && y >= 3 && y <= 5) {
                tabY.style.backgroundColor = 'rgb(0, 191, 255)'
                i.classList.toggle('light')
            } else if (x == 2 && y == 4) {
                tabY.style.backgroundColor = 'rgb(0, 191, 255)'
                i.classList.toggle('light')
            }
        }
    }

    function criarPolicia(x, y) {
        tab[x][y]['status'] = -1
        const pol = $cl(`X${x}Y${y}`)
        pol[0].classList.toggle('black')
        if (x == 0 && y >= 2 && y <= 6) {
            pol[0].classList.toggle('light')
        } else if (x == 1 && y >= 3 && y <= 5) {
            pol[0].classList.toggle('light')
        } else if (x == 2 && y == 4) {
            pol[0].classList.toggle('light')
        }
    }



    criarPolicia(0, 4)
    criarPolicia(1, 3)
    criarPolicia(2, 6)
    criarPolicia(3, 2)
    criarPolicia(4, 7)
    criarPolicia(5, 1)
    criarPolicia(6, 8)
    criarPolicia(7, 0)




    for (let n of i) {
        n.addEventListener('click', () => {
            if (!chamarPrisioneiro) {
                if (ordem == 'red') {
                    cor = false
                    for (let cl of n.classList) {
                        cor = cl == 'red' ? true : false
                        if (cor) { break }

                    }
                    if (cor) {
                        selecionarPrisioneiro = true
                        n.style.border = 'solid 5px red'
                        n.classList.toggle("selecionado")
                    }
                } else {
                    cor = false
                    for (let cl of n.classList) {
                        cor = cl == 'blue' ? true : false
                        if (cor) { break }
                    }
                    if (cor) {
                        selecionarPrisioneiro = true
                        n.style.border = 'solid 5px blue'
                        n.classList.toggle("selecionado")
                    }
                }
            }
        })
    }


    const index = $cl('index')


    for (let n of index) {
        n.addEventListener('click', async () => {
            if (selecionarPrisioneiro || chamarPrisioneiro) {
                const selecionarPrisioneiro0 = selecionarPrisioneiro
                const chamarPrisioneiro0 = chamarPrisioneiro
                const body = new FormData()
                body.set('tab0', tab)
                body.set('selecionarPrisioneiro0', selecionarPrisioneiro)
                body.set('chamarPrisioneiro0', chamarPrisioneiro)
                let xI;
                let yI;
                let xC;
                let yC;

                for (let k of n.classList) {
                    if (k.charAt(0) == "X" && k.length == 2) {
                        xI = k.charAt(1)
                        const xIndex0 = xI
                        body.set('xIndex0', xI)
                    }
                    if (k.charAt(0) == "Y" && k.length == 2) {
                        yI = k.charAt(1)
                        const yIndex0 = yI
                        body.set('yIndex0', yI)
                    }
                    if (k.charAt(0) == "X" && k.length == 4) {
                        const coordenada0 = k
                        body.set('coordenada0', k)
                    }
                }

                let yPolice;

                for (let y = 0; y <= 8; y++) {
                    if (tab[xI][y]['status'] == -1) {
                        yPolice = y
                        const yPolice0 = y
                        body.set('yPolice0', y)
                    }
                }



                const status = tab[xI][yI]['status']
                body.set('status', tab[xI][yI]['status'])
                const ordem0 = ordem
                body.set('ordem0', ordem)
                if (chamarPrisioneiro) {
                    const chamado = $cl("chamado")
                    for (let k of chamado[0].classList) {
                        if (k.charAt(0) == "X" && k.length == 2) {
                            xC = k.charAt(1)
                            const xCalled0 = xC
                            body.set('xCalled0', xC)
                        }
                        if (k.charAt(0) == "Y" && k.length == 2) {
                            yC = k.charAt(1)
                            const yCalled0 = yC
                            body.set('yCalled0', yC)
                        }
                    }
                    if (xC <= xI) {
                        if (yC <= yI) {
                            for (let y = yC; y <= yI; y++) {
                                body.set(`statusN${y}`, tab[xC][y]['status'])
                            }
                        } else {
                            for (let y = yC; y >= yI; y--) {
                                body.set(`statusN${y}`, tab[xC][y]['status'])
                            }
                        }
                    } else {
                        if (yC <= yI) {
                            for (let x = xC; x >= xI; x--) {
                                body.set(`statusN${x}`, tab[x][yC]['status'])
                            }
                        } else {
                            for (let x = xC; x >= xI; x--) {
                                body.set(`statusN${x}`, tab[x][yC]['status'])
                            }
                        }
                    }


                }

                const resposta = await fetch('../api/index.php', {
                    method: 'post',
                    body
                })

                const data = await resposta.json()
                reiniciar = false

                function movimentoPolicia(y, yPolice, moverPolicial) {
                    let modificarmoverPolicial = false
                    if (tab[xI][y]['status'] != 0 || y == data.yNewPolice) {
                        tab[xI][yPolice]['status'] = 0

                        const polOld = $cl(`X${xI}Y${yPolice}`)
                        polOld[0].classList.toggle('black')
                        if (xI == 0 && yPolice >= 2 && yPolice <= 6) {
                            polOld[0].classList.toggle('light')
                        } else if (xI == 1 && yPolice >= 3 && yPolice <= 5) {
                            polOld[0].classList.toggle('light')
                        } else if (xI == 2 && yPolice == 4) {
                            polOld[0].classList.toggle('light')
                        }
                        const polNew = $cl(`X${xI}Y${y}`)
                        if (xI == 0 && y >= 2 && y <= 6) {
                            polNew[0].classList.toggle('light')
                        } else if (xI == 1 && y >= 3 && y <= 5) {
                            polNew[0].classList.toggle('light')
                        } else if (xI == 2 && y == 4) {
                            polNew[0].classList.toggle('light')
                        }
                        polNew[0].classList.toggle('black')
                        let breakTime = false
                        if (tab[xI][y]['status'] != 0) {
                            console.log(modificarmoverPolicial)
                            modificarmoverPolicial = true
                            console.log(modificarmoverPolicial)
                            if (tab[xI][y]['status'] == 1) {
                                polNew[0].classList.toggle('red')
                                for (let index = 0; index <= 7; index++) {
                                    for (let c of i[index].classList) {
                                        if (c == 'red') {
                                            if (i[index].style.display == 'none') {
                                                i[index].style.display = 'flex'
                                                i[index].style.border = 'none'
                                                breakTime = true
                                            }
                                        }
                                    }
                                    if (breakTime) {
                                        break
                                    }
                                }
                            } else {
                                polNew[0].classList.toggle('blue')
                                for (let index = 0; index <= 7; index++) {
                                    for (let c of i[index].classList) {
                                        if (c == 'blue') {
                                            if (i[index].style.display == 'none') {
                                                i[index].style.display = 'flex'
                                                i[index].style.border = 'none'
                                                breakTime = true
                                            }
                                        }
                                    }
                                    if (breakTime) {
                                        break
                                    }
                                }
                            }
                        }
                        tab[xI][y]['status'] = -1
                    }
                    return modificarmoverPolicial
                }

                if (data.erro) {
                    alert(data.descricaoErro)
                } else {
                    console.log(`Vermelho -> ${data.vermelhoPoint}`)
                    console.log(`Azul -> ${data.azulPoint}`)
                    let indX;
                    let indY;
                    if (ordem == "red" && !data.fugiu) {
                        tab[xI][yI]['status'] = 1
                    } else if (!data.fugiu) {
                        tab[xI][yI]['status'] = 2
                    }

                    n.classList.toggle(ordem)
                    const selecionado = $cl("selecionado")
                    if (selecionado.length !== 0) {
                        selecionado[0].style.display = 'none'
                        selecionado[0].classList.toggle("selecionado")
                    }
                    const chamado = $cl("chamado")
                    if (chamado.length !== 0) {
                        chamado[0].classList.toggle(ordem)
                        chamado[0].style.border = "none"
                        chamado[0].classList.toggle("chamado")
                        tab[xC][yC]['status'] = 0

                        if (xI != 8) {
                            let moverPolicial = false
                            if (yPolice < data.yNewPolice) {
                                for (let yp = yPolice; yp <= data.yNewPolice; yp++) {
                                    moverPolicial = movimentoPolicia(yp, yPolice, moverPolicial)
                                    if (moverPolicial == true) {
                                        break
                                    }
                                }
                            } else {
                                for (let yp = yPolice; yp >= data.yNewPolice; yp--) {
                                    moverPolicial = movimentoPolicia(yp, yPolice, moverPolicial)
                                    if (moverPolicial == true) {
                                        break
                                    }
                                }
                            }


                        }
                    }

                    if (ordem == "red") {
                        ordem = "blue"
                    } else {
                        ordem = "red"
                    }
                    chamarPrisioneiro = false
                    selecionarPrisioneiro = false
                    if (data.ganhou != "Nenhum") {
                        const recado = $cr('div')
                        bodyy.appendChild(recado)
                        tabuleiro.style.display = 'none'
                        recado.style.backgroundColor = data.ganhou
                        recado.style.color = "white"
                        recado.style.fontFamily = "Arial"
                        recado.style.padding = "30px"
                        recado.style.display = "flex"
                        recado.style.flexDirection = "Column"
                        recado.style.alignItems = "center"
                        recado.style.justifyContent = "center"
                        recado.style.gap = "30px"
                        recado.style.fontSize = "25px"
                        const recadoPt1 = $cr("div")
                        recado.appendChild(recadoPt1)
                        recadoPt1.innerText = "VENCEDOR"
                        const recadoPt2 = $cr("div")
                        recado.appendChild(recadoPt2)
                        if (data.ganhou == "red" ) {
                            recadoPt2.innerText = `Parabéns ao Jogador Vermelho!`
                        } else {
                            recadoPt2.innerText = `Parabéns ao Jogador Azul!`
                        }
                        const recadoPt3 = $cr("div")
                        recado.appendChild(recadoPt3)
                        recadoPt3.innerText = "Reinicie a página para começar um novo jogo!"
                        const black = $cl("black")
                        const blue = $cl("blue")
                        const red = $cl("red")
                        const foraTab = $cl("foraTab")
                        const i = $cl('prisioneiro')
                        for (let i of black) {
                            i.classList.toggle("black")
                        }
                        for (let i of blue) {
                            i.classList.toggle("blue")
                        }
                        for (let i of red) {
                            i.classList.toggle("red")
                        }
                        for (let n of foraTab) {
                            n.style.display = "none"
                        }
                        for (let n of i) {
                            n.style.display = "none"
                        }
                    }
                }
            } else {
                if (!selecionarPrisioneiro) {
                    if (ordem == "red") {
                        for (let k of n.classList) {
                            if (k.charAt(0) == "X" && k.length == 2) {
                                xI = k.charAt(1)
                            }
                            if (k.charAt(0) == "Y" && k.length == 2) {
                                yI = k.charAt(1)
                            }
                        }
                        if (tab[xI][yI]['status'] == 1) {
                            chamarPrisioneiro = true
                            n.style.border = 'solid 2px red'
                            n.classList.toggle("chamado")
                        }
                    } else {
                        for (let k of n.classList) {
                            if (k.charAt(0) == "X" && k.length == 2) {
                                xI = k.charAt(1)
                            }
                            if (k.charAt(0) == "Y" && k.length == 2) {
                                yI = k.charAt(1)
                            }
                        }
                        if (tab[xI][yI]['status'] == 2) {
                            chamarPrisioneiro = true
                            n.style.border = 'solid 2px blue'
                            n.classList.toggle("chamado")
                        }
                    }
                }
            }
        })
    }


