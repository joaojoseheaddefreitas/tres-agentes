/* CAIRO leve: tela, voz (pt-BR-AntonioNeural) e modo conversa vindos do CAIRO da Casa Santerini. IA: Gemini via /api/chat. */
const OLA = (h => h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite')(new Date().getHours());
const abertura = de => `Olá! Que bom te ver por aqui! Sou o CAIRO, consultor comercial ${de}. Conheço cada produto, preço e solução da casa e estou pronto para te ajudar a fechar o melhor negócio agora — o que você está buscando hoje?`;
const PADROES = {
  santerini: {
    nome: 'Casa Santerini',
    sobre: 'Restaurante. Telefone (71) 3014-8880.', endereco: 'Rua do Teatro, 126 - Itapuã - Salvador/BA', horario: 'Diariamente, das 10:00 às 21:00',
    itens: "[Bebidas - Brancos, Rosés e Espumantes]\nStallone Sauvignon Blanc Manduria — R$ 125 (Garrafa) | Itália - Puglia. Seco, aromas de frutas tropicais, sálvia e folhas de tomate. Uvas: 100% Sauvignon Blanc. Teor alc.: 12% vol.\nStallone Chardonnay IGT Puglia (Vinícola Cantolio) — R$ 130 (Garrafa) | Itália - Puglia. Seco, aveludado, aromas cítricos, de maçã, abacaxi e baunilha. Uvas: 100% Chardonnay. Teor alc.: 12% vol.\nToscana Bianco di Montepulciano (Vecchia Cantina) — R$ 145 (Garrafa) | Itália - Toscana. Jovem, frutado, fresco, notas de frutas e flores brancas com toque de amêndoa amarga. Uvas: Trebbiano toscano. Teor alc.: 13% vol.\nPena Vermelha Vinho Verde DOC (Santos & Seixo) — R$ 106 (Garrafa) | Portugal - Tejo/Tomar. Meio seco, aromas de maçã, lima e frutas tropicais. Vegano. Uvas: Loureiro, Arinto e Trajadura. Teor alc.: 10,5% vol.\nRosato di Sangiovese Martoccia di Montalcino — R$ 170 (Garrafa) | Itália - Toscana. Rosé fresco, aromas de pasta de frutas amarelas com notas cítricas. Vegano. Uvas: Sangiovese Grosso. Teor alc.: 12% vol.\nEspumante Verse Brut — R$ 100 (Garrafa) | Brasil - Serra Gaúcha. Perlage fino, aromas de frutas cítricas tropicais com toque de mel tostado. Vegano. Uvas: Riesling e Trebbiano. Teor alc.: 11% vol.\nTaça Verse Brut — R$ 22 (Taça)\n[Bebidas - Tintos]\nLa Silla Carmenérè — R$ 108 (Garrafa) | Chile - Valle Central. Corpo médio, taninos sedosos, aromas de amora, tabaco e especiarias. Vegano. Uvas: 100% Carménère. Teor alc.: 13% vol.\nLa Silla Malbec — R$ 118 (Garrafa) | Chile - Valle Central. Fresco, corpo médio, aromas de frutas negras, especiarias doces e café. Vegano. Uvas: 100% Malbec. Teor alc.: 13,5% vol.\nStallone Cabernet Sauvignon Puglia IGT - Manduria — R$ 146 (Garrafa) | Itália - Puglia. Macio e aveludado, aromas de frutas maduras, amora silvestre e canela. Uvas: 100% Cabernet Sauvignon. Teor alc.: 13,5% vol.\nChianti Poggio Tosco DOCG — R$ 160 (Garrafa) | Itália - Toscana. Seco frutado, levemente tânico e aveludado. Uvas: 90% Sangiovese e 10% Canaiolo. Teor alc.: 13% vol.\n[Bebidas - Cervejas 600ml]\nItaipava 600ml — R$ 14 (600 ml) | Cerveja Itaipava gelada, garrafa de 600ml para compartilhar.\nAmstel 600ml — R$ 18 (600 ml) | Cerveja Amstel gelada, garrafa 600ml.\nStella Artois 600ml — R$ 22 (600 ml) | Cerveja Stella Artois gelada, garrafa 600ml.\nHeineken 600ml — R$ 22 (600 ml) | Cerveja Heineken gelada, garrafa 600ml.\nImpério Lager 600ml — R$ 18 (600 ml) | Cerveja Império Lager gelada, garrafa 600ml.\nAntarctica Original 600ml — R$ 22 (600 ml) | Cerveja Antarctica Original gelada, garrafa 600ml.\n[Bebidas - Long Necks]\nImpério Ultra — R$ 14 (Long neck) | Long neck Império Ultra gelada.\nImpério Lager Long Neck — R$ 13 (Long neck) | Long neck Império Lager gelada.\nBudweiser Long Neck — R$ 15 (Long neck) | Long neck Budweiser gelada.\nHeineken Long Neck — R$ 17 (Long neck) | Long neck Heineken gelada.\nHeineken s/ Álcool — R$ 17 (Long neck) | Long neck Heineken 0.0 gelada.\nCorona Long Neck — R$ 18 (Long neck) | Long neck Corona gelada, com limão.\nCorona s/ Álcool — R$ 18 (Long neck) | Long neck Corona Cero gelada.\nCoronita 210ml — R$ 14 (210 ml) | Coronita gelada, 210ml.\nStella Gold s/ Glúten — R$ 17 (Long neck) | Long neck Stella Artois Gold sem glúten gelada.\nMalzbier Lata ou Long Neck — R$ 16 (Unidade) | Malzbier gelada, lata ou long neck.\nIce Smirnoff — R$ 18 (Long neck) | Smirnoff Ice gelada.\nIce 51 — R$ 16 (Long neck) | 51 Ice gelada.\nIce Leev — R$ 12 (Long neck) | Ice Leev gelada.\n[Bebidas - Drinks]\nMojito — R$ 35 (Taça 300 ml) | Suco de limão, água com gás, rum e hortelã.\nBob Marley — R$ 35 (Taça 300 ml) | Licor de menta, groselha e suco de laranja.\nAperol Spritz — R$ 35 (Taça 300 ml) | Espumante, Aperol e soda.\nGin Tônica — R$ 35 (Taça 300 ml) | Gin Tanqueray e água tônica.\nSangria — R$ 35 (Taça 300 ml) | Vinho tinto, frutas vermelhas, soda e suco de laranja.\nSex on the Beach — R$ 35 (Taça 300 ml) | Suco de laranja, licor de pêssego, granadina e vodka.\nMargarita Frozen — R$ 35 (Taça 300 ml) | Tequila, gelo, Cointreau e suco de limão.\nBlue Lagoon — R$ 35 (Taça 300 ml) | Suco de limão, vodka e curaçau blue.\nMoscow Mule — R$ 35 (Caneca 300 ml) | Vodka Absolut, sumo de limão, xarope de gengibre e espuma de gengibre.\nBeach Farol Drink — R$ 35 (Taça 300 ml) | Vodka blue, licor de menta, sumo de limão e leite condensado. O drink da casa!\nChivas Colins — R$ 40 (Taça 300 ml) | Whisky Chivas 12 anos, xarope de gengibre, soda e sumo de limão.\n43 Sensações — R$ 40 (Taça 300 ml) | Licor 43, vodka, sumo de limão e maracujá.\nSpicy Lemonade — R$ 40 (Taça 300 ml) | 50ml Absolut Tabasco, 15ml suco de limão, 150ml Schweppes Citrus e 1 limão taiti ou siciliano.\nBlood Mary — R$ 40 (Taça 300 ml) | 50ml Absolut Tabasco, 30ml suco de tomate, 10ml molho inglês, pitada de sal, pimenta do reino e 1 limão taiti.\nMagic Candy (s/ álcool) — R$ 35 (Taça 300 ml) | Morango, leite condensado, marshmallow, granulado e espuma especial.\nMagic Candy (c/ álcool) — R$ 40 (Taça 300 ml) | Morango, leite condensado, marshmallow, granulado, espuma especial e vodka.\nChoc Drink (s/ álcool) — R$ 30 (Taça 300 ml) | Leite condensado, creme de leite, cacau em pó e leite líquido.\nChoc Drink (c/ álcool) — R$ 35 (Taça 300 ml) | Leite condensado, creme de leite, cacau em pó, leite líquido e vodka.\nCoquetel de Morango (s/ álcool) — R$ 25 (Taça 300 ml) | Leite condensado, abacaxi, morango e gelo.\nCoquetel de Morango (c/ álcool) — R$ 30 (Taça 300 ml) | Leite condensado, abacaxi, morango, gelo e vodka.\n[Bebidas - Caipirinha / Caipiroska]\nCaipirinha — R$ 20 (300 ml) | Cachaça, limão taiti, açúcar e gelo. Consultar frutas disponíveis.\nCaipiríssima — R$ 30 (300 ml) | Rum, limão, açúcar e gelo. Consultar frutas disponíveis.\nCaipiroska de Fruta (vodka nacional) — R$ 25 (300 ml) | Vodka nacional, fruta da estação, açúcar e gelo. Consultar frutas disponíveis.\nCaipiroska de Fruta (vodka importada) — R$ 30 (300 ml) | Vodka importada, fruta da estação, açúcar e gelo. Consultar frutas disponíveis.\n[Bebidas - Sucos 500ml]\nSuco de Laranja — R$ 18 (500 ml) | Suco natural de laranja feito na hora.\nSuco de Abacaxi — R$ 18 (500 ml) | Suco natural de abacaxi batido na hora.\nSuco de Morango — R$ 18 (500 ml) | Suco natural de morango batido na hora.\nSuco de Limão — R$ 18 (500 ml) | Limonada natural gelada.\nSuco de Maracujá — R$ 18 (500 ml) | Suco natural de maracujá batido na hora. Consultar frutas disponíveis.\n[Bebidas - Diversos]\nRefrigerante Lata — R$ 7 (350 ml) | Coca-Cola, Guaraná Antarctica ou Sprite. Gelada.\nH2OH! — R$ 15 (500 ml) | H2OH! gelada.\nCoco Verde — R$ 8 (1 unidade) | Água de coco fresca direto do coqueiro, servida gelada na praia.\nCoco na Jarra — R$ 15 (1 L) | Jarra de água de coco gelada.\nÁgua s/ Gás — R$ 5 (500 ml) | Água mineral natural gelada.\nÁgua c/ Gás — R$ 6 (500 ml) | Água mineral com gás gelada.\nÁgua Tônica — R$ 7 (350 ml) | Água tônica gelada.\nEnergético Red Bull — R$ 15 (250 ml) | Energético Red Bull gelado.\nSumo de Limão — R$ 2 (Dose) | Sumo de limão espremido na hora.\nGelo de Coco — R$ 8 (Pacote) | Gelo de coco para acompanhar sua bebida.\n[Bebidas - Doses]\nLicor 43 — R$ 30 (50 ml) | Dose de Licor 43.\nWhisky Gold Label — R$ 45 (50 ml) | Dose de Johnnie Walker Gold Label.\nWhisky Red Label — R$ 25 (50 ml) | Dose de Johnnie Walker Red Label.\nWhisky Chivas Regal — R$ 30 (50 ml) | Dose de Chivas Regal 12 anos.\nWhisky Old Parr — R$ 30 (50 ml) | Dose de Old Parr 12 anos.\nBuchanan's — R$ 35 (50 ml) | Dose de Buchanan's 12 anos.\nConhaque Dreher — R$ 10 (50 ml) | Dose de conhaque Dreher.\nConhaque Alcatrão — R$ 10 (50 ml) | Dose de conhaque de alcatrão.\nConhaque Domecq — R$ 15 (50 ml) | Dose de conhaque Domecq.\nCampari — R$ 15 (50 ml) | Dose de Campari.\nSeleta — R$ 15 (50 ml) | Dose de cachaça Seleta.\nCachaça Asa Branca — R$ 10 (50 ml) | Dose de cachaça Asa Branca.\nCachaça Moicana Ouro — R$ 12 (50 ml) | Dose de cachaça Moicana Ouro.\nPitu ou 51 — R$ 6 (50 ml) | Dose de cachaça Pitu ou 51.\nBacardi — R$ 15 (50 ml) | Dose de rum Bacardi.\nTequila — R$ 25 (50 ml) | Dose de tequila.\n[Bebidas - Espumantes & Vinhos]\nEspumante Chandon — R$ 200 (Garrafa 750 ml) | Espumante Chandon gelado.\nVinho Pérgola — R$ 80 (Garrafa 750 ml) | Vinho Pérgola tinto ou branco.\nVinho Quinta do Morgado — R$ 80 (Garrafa 750 ml) | Vinho Quinta do Morgado tinto suave.\nCasillero del Diablo — R$ 120 (Garrafa 750 ml) | Vinho Casillero del Diablo.\n[Entradas]\nCouvert Artesanal — R$ 42 | Pães artesanais, manteigas aromatizadas, azeite extravirgem e seleção de molhos da casa.\nTrio de Bruschettas — R$ 58 | Pão artesanal com sabores: Mar (frutos do mar do dia) e Terra (tomate confit, pesto e burrata).\nCarpaccio de Carne — R$ 66 | Filé mignon laminado, molho artesanal, tomate confit, chips de milho e gel de cebola.\nTartare de Carne — R$ 65 | Mignon cortado na ponta da faca, alcaparras, cebola roxa, mostarda francesa e chips artesanais.\nCarpaccio de Polvo — R$ 70 | Polvo laminado, molho cítrico, chips de tapioca e farofa de alga.\nCeviche Santerini — R$ 60 | Peixe fresco, leite de tigre, cebola roxa, manga e caviar de maracujá.\n[Petiscos - Petiscos]\nCarne de Sol da Terra (Porção) — R$ 98 | 200 g de carne, purê de banana-da-terra e farofa crocante.\nEscondidinho de Carne de Sol — R$ 74\nCarne de Sol com Fritas — R$ 86\nCarne de Sol com Queijo Coalho — R$ 92 | 200 g de carne + 180 g de queijo.\nPastel de Frango — R$ 38\nPastel de Camarão — R$ 45\nCroquete de Polvo — R$ 40\nCaldo de Frutos do Mar — R$ 32\nBolinho de Peixe — R$ 45\nFilé Mignon ao Molho Gorgonzola — R$ 89 | Acompanha pão.\nFilé ao Molho Madeira com Fritas — R$ 80\nDadinho de Tapioca — R$ 45 | Recheado com carne de sol e geleia de pimenta.\nCasquinha de Siri — R$ 45\n[Petiscos - Porções]\nArroz Branco — R$ 16\nPirão — R$ 19\nFarofa da Casa — R$ 18\nAipim — R$ 29\nCesta de Pães — R$ 18\n[Petiscos - Petiscos (300g)]\nBatata Frita — R$ 30 (300g) | Batatas fritas crocantes salpicadas com orégano e sal marinho.\nCarne do Sol c/ Fritas — R$ 75 (300g) | Batata frita palito crocante + carne do sol na manteiga de garrafa. O clássico da praia!\nCarne do Sol com Farofa e Salada — R$ 75 (300g) | Carne do sol acebolada na manteiga de garrafa, acompanhada de farofa e salada.\nFritas + Carne do Sol e Aipim 800g — R$ 75 (800g) | Batata frita, carne do sol na manteiga de garrafa e aipim frito. Porção grande para compartilhar.\nNordestão — R$ 85 (300g) | Carne do sol, calabresa, queijo coalho, farofa, macaxeira frita e salada.\nArrumadinho — R$ 85 (300g) | Carne do sol, feijão verde, farofa e vinagrete.\nBarca Mista — R$ 205 (Serve 3-4) | Camarão, isca de peixe, lula, carne do sol, calabresa, batata frita e salada. Para compartilhar.\nCamarão ao Alho e Óleo — R$ 65 (300g) | Camarão salteado no azeite com muito alho e cheiro-verde.\nCamarão à Milanesa — R$ 90 (300g) | Camarões grandes empanados e fritos, crocantes por fora. Com molho tartar.\nCamarão c/ Queijo Coalho na Chapa — R$ 90 (300g) | Camarão grelhado na chapa com cubos de queijo coalho dourado.\nQueijo Coalho na Chapa — R$ 30 (300g) | Queijo coalho dourado na chapa, servido com melaço.\nLambreta — R$ 20 (Dúzia + caldo) | Lambreta cozida no vapor com tomate, cebola e coentro. Acompanha copo de caldo quente.\nCaranguejo com Pirão (3 unid.) — R$ 35 (3 unidades) | Caranguejos cozidos no bafo com tempero verde fresco e leite de coco. Acompanha pirão e vinagrete.\nAcarajé Completo (unid.) — R$ 25 (1 unidade) | Acarajé tradicional com vatapá, caruru, camarão seco e salada.\nAcarajé Porção 10 unid. — R$ 45 (10 unidades) | Porção de mini acarajés com vatapá e camarão. Ideal para compartilhar.\nPorção de Passarinha — R$ 35 (300g) | Passarinha (baço) acebolada e bem temperada. Acompanha farofa e salada.\nFrango à Passarinho — R$ 65 (300g) | Frango à passarinho crocante, tempero da casa. Acompanha farofa e salada.\nIsca de Frango — R$ 65 (300g) | Iscas de frango fritas, douradas e crocantes. Acompanha farofa e salada.\nIsca de Peixe — R$ 85 (300g) | Iscas de peixe douradas e sequinhas. Acompanha farofa e salada.\nIsca Completa de Frango — R$ 85 (Serve 2) | Iscas de frango fritas com farofa, salada e batata frita.\nIsca Completa de Peixe — R$ 105 (Serve 2) | Iscas de peixe douradas com farofa, salada e batata frita.\nPititinga — R$ 55 (300g) | Peixinhos locais inteiros empanados e fritos bem sequinhos. Acompanha farofa e salada.\nMix de Pastéis – Cesta 6 unid. — R$ 40 (6 unidades) | Cesta com 6 pastéis: sabores carne, camarão e queijo.\n[Petiscos - Bolinhos (8 unid.)]\nCamarão Encapotado — R$ 45 (8 unidades) | Camarões inteiros envoltos em massa crocante. Acompanha molho da casa.\nBolinho Misto — R$ 45 (8 unidades) | Bolinhos sortidos fritos, crocantes por fora e cremosos por dentro.\nBolinho de Bacalhau — R$ 40 (8 unidades) | Bolinhos crocantes por fora e cremosos por dentro. Receita portuguesa.\nBolinho de Charque — R$ 40 (8 unidades) | Bolinho de charque desfiado com massa de aipim. Crocante e bem temperado.\nCoxinha de Frango c/ Requeijão — R$ 40 (8 unidades) | Coxinhas de frango cremosas com requeijão.\n[Petiscos - Caldos]\nCaldo de Sururu — R$ 30 (300 ml) | Caldo de sururu cremoso com leite de coco e coentro. Ideal para esquentar.\nCaldo de Camarão — R$ 30 (300 ml) | Caldo reforçado de camarão com pimenta a gosto.\nCaldo de Polvo — R$ 30 (300 ml) | Caldo de polvo encorpado, temperado com cheiro-verde.\n[Pratos - Massas Artesanais]\nSpaghetti Carbonara do Mar — R$ 68 | Molho cremoso com frutos do mar.\nCavatelli ao Ragú de Polvo — R$ 60 | Massa artesanal com ragú de polvo.\nGnocchi Pesto do Mare — R$ 66 | Nhoque artesanal ao pesto com frutos do mar.\nRavioli de Camarão ao Bisque — R$ 64 | Massa artesanal recheada com camarão ao molho bisque cremoso.\nFettuccine ou Spaghetti à Lagosta (Individual) — R$ 70 | Massa fresca com lagosta.\nFettuccine ou Spaghetti à Lagosta (Família - 3 a 4 pessoas) — R$ 280 | Massa fresca com lagosta para compartilhar.\n[Pratos - Pratos Individuais]\nMedalhão de Filé ao Vinho Tinto — R$ 115 | Acompanhamento à escolha: Risoto de Parmesão, Risoto Siciliano, Fettuccine na manteiga e sálvia ou Fettuccine ao Pomodoro.\n[Pratos - Para Compartilhar]\nMoqueca de Peixe — R$ 175 | Acompanha arroz, farofa e pirão.\nPeixe Frito Inteiro — R$ 210 | Acompanha arroz, vinagrete e farofa.\nGrelhado Positano (2 a 3 pessoas) — R$ 360 | Lagosta, polvo, camarão, peixe, lula e vieiras.\n[Pratos - Especialidades para Compartilhar]\nPicanha Rústica (2 a 3 pessoas) — R$ 200 | 400 g de carne, arroz, farofa e batatas rústicas.\nCarne de Sol da Terra — R$ 180 | 400 g de carne, aipim, banana-da-terra e queijo coalho.\nParmegiana de Frango — R$ 120 | 400 g de filé de frango, arroz e purê de batatas.\nParmegiana de Filé — R$ 180 | 400 g de filé, arroz e purê de batatas.\n[Pratos - Pratos Executivos]\nBife à Cavalo — R$ 50 (Individual) | Bife grelhado com ovo, arroz, feijão, vinagrete e batata frita.\nFilé de Carne à Parmegiana — R$ 60 (Individual) | Filé bovino empanado ao molho de tomate e queijo gratinado. Acompanha arroz, legumes e purê de batata.\nFilé de Frango Grelhado — R$ 60 (Individual) | Filé de frango grelhado no ponto. Acompanha arroz, legumes e purê de batata.\nFilé de Frango à Parmegiana — R$ 60 (Individual) | Filé de frango empanado ao molho de tomate e queijo gratinado. Acompanha arroz, legumes e purê de batata.\nPosta de Peixe Grelhada — R$ 50 (Individual) | Posta de peixe grelhada, no ponto. Acompanha arroz, legumes e purê de batata.\nStrogonoff de Frango — R$ 50 (Individual) | Strogonoff de frango cremoso. Acompanha arroz e batata palha.\nStrogonoff de Camarão — R$ 65 (Individual) | Strogonoff de camarão cremoso. Acompanha arroz e batata palha.\n[Pratos - Pratos Especiais]\nEscondidinho de Frango — R$ 100 (Serve 2) | Frango desfiado com purê de aipim cremoso, gratinado. Acompanha arroz e vinagrete.\nEscondidinho de Carne do Sol — R$ 110 (Serve 2) | Carne do sol desfiada com purê de aipim cremoso, gratinado. Acompanha arroz e vinagrete.\nEscondidinho de Camarão — R$ 120 (Serve 2) | Camarão ao molho com purê de aipim cremoso, gratinado. Acompanha arroz e vinagrete.\nCarne do Sol Sertaneja — R$ 150 (Serve 2-3) | Carne do sol na manteiga de garrafa com macaxeira, queijo coalho, farofa e vinagrete.\nPicanha na Chapa — R$ 170 (Serve 2-3) | Picanha fatiada na chapa. Acompanha arroz, feijão tropeiro, vinagrete e batata frita.\nPicanha Suína — R$ 120 (Serve 2) | Picanha suína na chapa. Acompanha arroz, feijão fradinho, farofa e vinagrete.\nSalmão na Chapa com Camarão — R$ 170 (Serve 2) | Salmão grelhado coberto com camarões. Acompanha arroz, legumes e purê de batata.\nFettuccine de Camarão — R$ 100 (Serve 2) | Fettuccine ao molho cremoso com camarões e parmesão.\nAbacaxi Tropical — R$ 120 (Serve 2) | Abacaxi recheado com camarão cremoso e queijo gratinado.\nSalada de Polvo — R$ 150 (Serve 2) | Polvo cozido no ponto, ao vinagrete fresco com legumes.\nSalada de Polvo com Camarão — R$ 180 (Serve 2-3) | Polvo e camarão ao vinagrete fresco. Acompanha legumes, arroz, farofa e purê de batata.\nChapa Prime — R$ 200 (Serve 3-4) | Polvo grelhado, anéis de lula, camarão e lagosta grelhada – 200g cada.\n[Pratos - Moquecas & Peixes Fritos]\nMoqueca de Vermelho — R$ 200 (Serve 2-3) | Vermelho fresco no leite de coco, azeite de dendê e coentro. Acompanha arroz, pirão, feijão fradinho e farofa.\nMoqueca de Corvina — R$ 170 (Serve 2-3) | Corvina no leite de coco, azeite de dendê e coentro. Acompanha arroz, pirão, feijão fradinho e farofa.\nMoqueca de Pescada Amarela — R$ 220 (Serve 2-3) | Pescada amarela no leite de coco, azeite de dendê e coentro. Acompanha arroz, pirão, feijão fradinho e farofa.\nMoqueca de Camarão — R$ 200 (Serve 2-3) | Camarões frescos no leite de coco caseiro, azeite de dendê e coentro. Acompanha arroz, pirão, feijão fradinho e farofa.\nMoqueca Mista — R$ 250 (Serve 3-4) | Peixe e camarão no leite de coco, azeite de dendê e coentro. Acompanha arroz, pirão, feijão fradinho e farofa.\nMariscada — R$ 270 (Serve 3-4) | Seleção completa de frutos do mar: camarão, polvo, peixe e lagosta. Acompanha arroz, pirão, feijão fradinho e farofa.\nCorvina Frita Inteira — R$ 170 (Serve 2-3) | Corvina inteira frita na hora. Acompanha arroz, vinagrete, feijão fradinho, farofa e batata frita.\nPeixe Vermelho Frito Inteiro — R$ 200 (Serve 2-3) | Peixe vermelho do dia frito inteiro na hora. Acompanha arroz, vinagrete, feijão fradinho, farofa e batata frita.\nPescada Amarela Frita em Posta — R$ 160 (Serve 2) | Postas de pescada amarela fritas e sequinhas. Acompanha arroz, vinagrete, feijão fradinho e farofa.\n[Pratos - Guarnições]\nArroz — R$ 10 (300g) | Arroz branco soltinho preparado com alho e azeite.\nFeijão Fradinho — R$ 15 (300g) | Feijão fradinho temperado, porção extra.\nFeijão Tropeiro — R$ 20 (300g) | Feijão tropeiro com farinha, bacon e calabresa.\nVinagrete — R$ 10 (200g) | Tomate, pimentão, cebola, coentro e azeite. Bem temperado.\nFarofa — R$ 10 (300g) | Farofa crocante temperada com manteiga de garrafa.\nPirão de Moqueca — R$ 20 (300g) | Pirão cremoso feito com o caldo da moqueca.\n[Pratos - Menu Kids]\nFilé de Carne (Kids) — R$ 48 | Com arroz e batatas.\nFilé de Frango (Kids) — R$ 45 | Com arroz e batatas.\nMini Parmegiana de Carne — R$ 50 | Porção kids.\n[Sobremesas - Sobremesas da Casa]\nPudim da Casa — R$ 42\nTrês Texturas — R$ 48 | Sobremesa autoral.\nGota de Maracujá — R$ 45\n[Sobremesas - Picolés]\nPicolé Cookies e Cream — R$ 18 (1 unidade) | Picolé artesanal sabor cookies e cream.\nPicolé Clássico — R$ 18 (1 unidade) | Picolé artesanal sabor clássico.\nPicolé Leite e Creme de Avelã — R$ 16 (1 unidade) | Picolé artesanal sabor leite e creme de avelã.\nPicolé Chocolate Belga c/ Brigadeiro — R$ 16 (1 unidade) | Picolé artesanal sabor chocolate belga c/ brigadeiro.\nPicolé Morango c/ Leite Condensado — R$ 16 (1 unidade) | Picolé artesanal sabor morango c/ leite condensado.\nPicolé Torta de Limão — R$ 15 (1 unidade) | Picolé artesanal sabor torta de limão.\nPicolé Mousse de Maracujá — R$ 15 (1 unidade) | Picolé artesanal sabor mousse de maracujá.\nPicolé Coco — R$ 15 (1 unidade) | Picolé artesanal sabor coco.\nPicolé Paçoca — R$ 15 (1 unidade) | Picolé artesanal sabor paçoca.\nPicolé Morango — R$ 15 (1 unidade) | Picolé artesanal sabor morango.\nPicolé Chocolate Zero — R$ 15 (1 unidade) | Picolé artesanal sabor chocolate zero.\n[Sobremesas - Conveniência]\nCarlton — R$ 20 (1 unidade) | Carlton.\nHollywood — R$ 20 (1 unidade) | Hollywood.\nLucky Strike — R$ 18 (1 unidade) | Lucky Strike.\nIsqueiro — R$ 10 (1 unidade) | Isqueiro.\nHalls — R$ 5 (1 unidade) | Halls.\nMentos — R$ 5 (1 unidade) | Mentos.\nPirulito Pop Grande — R$ 4 (1 unidade) | Pirulito Pop Grande.\nPirulito — R$ 2 (1 unidade) | Pirulito.",
    whatsapp: '', saudacao: 'Olá! Seja muito bem-vindo à Casa Santerini! Sou o CAIRO, seu maître digital. Já estou com os melhores pratos do dia na ponta da língua — quer que eu te indique o que está saindo de mais especial hoje ou já quer garantir sua mesa?'
  },
  cairo: {
    nome: 'CAIRO — Hotelaria, Bares e Restaurantes',
    sobre: 'Hotéis, bares e restaurantes.',
    itens: `[Eventos e pacotes]
Aniversário — sob consulta
Confraternização — sob consulta
Grupos — sob consulta
Evento corporativo — sob consulta
Pacote especial — sob consulta`,
    whatsapp: '', saudacao: 'E aí, tudo bem? Sou o CAIRO! Ajudo donos de restaurantes, bares e hotéis a lotarem o salão, fecharem eventos e não perderem nenhum cliente no WhatsApp na hora do pico. Me conta rapidinho: qual é o seu negócio hoje para eu te mostrar como multiplico suas vendas?'
  },
  loja: {
    nome: 'Minha Empresa',
    sobre: 'Multiprodutos e prestação de serviços.',
    itens: `[Serviços]
Serviço A — R$ 180
Manutenção ou instalação — sob consulta
Visita técnica — sob consulta
[Produtos]
Produto B — R$ 100`,
    whatsapp: '', saudacao: abertura('da nossa empresa')
  }
};

const tipoPath = location.pathname.replace(/\//g, '');
const tipo = Object.hasOwn(PADROES, tipoPath) ? tipoPath : 'santerini';
const guarda = 'empresa_' + tipo;
let empresa, mensagens = [], ocupado = false;

// O link para presentear leva os dados da empresa compactados depois do "#".
async function compactar(obj) {
  const fluxo = new Blob([JSON.stringify(obj)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const bytes = new Uint8Array(await new Response(fluxo).arrayBuffer());
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
async function descompactar(s) {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
  const fluxo = new Blob([Uint8Array.from(bin, c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return JSON.parse(await new Response(fluxo).text());
}
const alterados = () => Object.fromEntries(Object.entries(empresa).filter(([k, v]) => v !== PADROES[tipo][k]));
// Só o link com ?dono mostra os botões de edição; o do cliente abre limpo.
const presente = () => location.hash.startsWith('#p=') || (location.hash.startsWith('#c=') && !new URLSearchParams(location.search).has('dono'));
let dono = new URLSearchParams(location.search).has('dono') && !location.hash.startsWith('#p=');
const link = async paraDono => `${location.origin}/${tipo}${paraDono ? '?dono' : ''}#${paraDono ? 'c' : 'p'}=${await compactar(alterados())}`;

const TELA = {
  santerini: { cargo: 'Maître virtual', ver: 'Ver cardápio', chips: ['O que o chef sugere?', 'Harmonize um vinho', 'Quero reservar uma mesa', 'Fazer um pedido'] },
  cairo: { cargo: 'Comercial de hotéis, bares e restaurantes', ver: 'Ver ofertas', chips: ['Quais são as promoções?', 'Quero fazer um aniversário', 'Confraternização da empresa', 'Reserva para grupo'] },
  loja: { cargo: 'Consultor comercial', ver: 'Ver catálogo', chips: ['Quais serviços vocês fazem?', 'Quero um orçamento', 'Condições de pagamento', 'Prazo de entrega'] }
};
const RAMOS = { santerini: ['Restaurante'], cairo: ['Hotel', 'Bar', 'Restaurante'], loja: ['Prestação de serviços', 'Indústria', 'Comércio', 'Distribuidor', 'Loja', 'Clínica'] };
const perfil = () => tipo;
const saudacao = () => empresa.nome === PADROES[tipo].nome ? PADROES[tipo].saudacao
  : tipo === 'loja' ? abertura('da empresa ' + empresa.nome)
  : tipo === 'santerini' ? PADROES.santerini.saudacao.replace('Casa Santerini', empresa.nome)
  : `E aí, tudo bem? Sou o CAIRO, do comercial de ${empresa.nome}! Tenho promoções e pacotes para aniversários, grupos e confraternizações. Me conta: o que você quer comemorar?`;


var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
var lang = 'pt-BR', voz = true, conversa = false, rec = null, ouvindo = false, aberto = true, apresentado = false;
let cutucado = false, relogio;
function $(s) { return document.querySelector(s); }
function cfgG() { return {}; }
function estado(t) { $('#cairo-st').textContent = t; }
function msg(cls, txt) {
  const l = $('#cairo-l');
  if (cls === 'e') estado(txt);
  const d = document.createElement('div'); d.className = 'mg ' + cls; d.textContent = txt;
  l.appendChild(d); l.scrollTop = l.scrollHeight; return d;
}
function acao(rotulo, fn) {
  const b = document.createElement('button'); b.type = 'button'; b.textContent = rotulo;
  b.onclick = fn; $('#cj-ac').replaceChildren(b);
}
function whats(resumo) {
  let n = String(empresa.whatsapp || '').replace(/\D/g, '');
  const texto = 'Olá! Conversei com o CAIRO (' + empresa.nome + '). ' + (resumo || 'Gostaria de mais informações.');
  if (!n) { if (resumo) return copiar(texto, $('#cj-ac button')); return msg('e', dono ? 'O WhatsApp ainda não está cadastrado. Toque em Configurar / Alimentar Agente.' : 'O WhatsApp ainda não está disponível. Fale com a equipe.'); }
  if (n.length <= 11) n = '55' + n;
  window.open('https://wa.me/' + n + '?text=' + encodeURIComponent(texto), '_blank');
}
async function copiar(texto, botao) {
  try {
    await navigator.clipboard.writeText(texto);
    const antes = botao.textContent; botao.textContent = 'Copiado!';
    setTimeout(() => botao.textContent = antes, 2000);
  } catch { prompt('Copie o texto abaixo:', texto); }
}
function falarTudo(t) { const f = novaFala(); f.add(t); f.fecha(); }
function aguardar() {
  clearTimeout(relogio);
  relogio = setTimeout(() => {
    if (cutucado || ocupado || falando || !emLigacao() || document.hidden || $('#cj-in').value || document.querySelector('dialog[open]')) return;
    cutucado = true; paraMic();
    const t = { santerini: 'Se quiser, posso sugerir uma entrada e uma bebida para começar. O que você prefere?', cairo: empresa.nome === PADROES.cairo.nome ? 'Se quiser, te mostro na prática. Seu negócio é restaurante, bar ou hotel?' : 'Se quiser, já monto uma proposta para o seu evento. Para quantas pessoas seria?', loja: 'Se quiser, já preparo um orçamento. Qual produto ou serviço e em que quantidade?' }[perfil()];
    msg('a', t); mensagens.push({ de: 'agente', texto: t }); falarTudo(t);
  }, 30000);
}
/* ── voz ── um único locutor (pt-BR-AntonioNeural via /api/tts) do começo ao fim. Nunca usa a voz do navegador. */
function limpaFala(t){return t.replace(/\[\[lang:[^\]]*\]\]/g,'').replace(/[*_#`>]/g,'').replace(/\s+/g,' ').trim()}
/* Celular e Chrome só liberam áudio depois de um gesto do usuário: toca um áudio mudo no 1º toque/clique. */
var player=new Audio(),SIL='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',pLiberado=false,ctl=null;
player.preload='auto';player.setAttribute('playsinline','');
function destrava(){
  if(pLiberado)return;
  try{player.src=SIL;var pr=player.play();if(pr&&pr.then)pr.then(function(){player.pause();pLiberado=true}).catch(function(){});else pLiberado=true}catch(e){}
}
['click','touchstart','keydown'].forEach(function(ev){document.addEventListener(ev,destrava,{capture:true,passive:true})});
function calaVoz(){var o=$('#cj-orb');if(o)o.classList.remove('fala');sessao++;falando=false;try{if(ctl)ctl.abort()}catch(e){}ctl=null;try{player.onended=player.onerror=player.onplaying=null;player.pause()}catch(e){}}
function urlTts(){var c=cfgG();return c.cairoTts||'/api/tts'}
/* Português é sempre pt-BR: a voz nunca muda, mesmo que a IA marque pt-PT. */
function langTts(){return /^pt/i.test(lang)?'pt-BR':lang}
/* Divide em frases curtas (até ~160 caracteres) para tocar a 1ª sem esperar o resto e nunca engasgar. */
function frases(t){
  var fr=(t.match(/[^.!?…\n]+[.!?…]*/g)||[t]).map(function(x){return x.trim()}).filter(Boolean),out=[],buf='';
  fr.forEach(function(f){buf=buf?buf+' '+f:f;if(buf.length>=25){out.push(buf);buf=''}});
  if(buf){if(out.length&&buf.length<25)out[out.length-1]+=' '+buf;else out.push(buf)}
  var fim=[];out.forEach(function(x){while(x.length>160){var k=x.lastIndexOf(', ',160);if(k<50)k=x.lastIndexOf(' ',160);if(k<50)k=160;fim.push(x.slice(0,k+1).trim());x=x.slice(k+1).trim()}if(x)fim.push(x)});
  return fim;
}
var falando=false,sessao=0,avisouFalha=false,ouviu=false;
/* Uma tentativa ao /api/tts, com limite de 10 s. */
function pedeAudio1(txt,sinal){
  var ac=window.AbortController?new AbortController():null,vig=setTimeout(function(){if(ac)ac.abort()},10000);
  if(sinal&&ac)sinal.addEventListener('abort',function(){ac.abort()});
  return fetch(urlTts(),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({texto:txt,lang:langTts()}),signal:ac?ac.signal:undefined}).then(function(r){
    return r.json().catch(function(){return{}}).then(function(j){
      if(!r.ok||!j.audioContent)throw new Error('/api/tts HTTP '+r.status+' | '+(j.erro||'sem_audio')+(j.detalhe?' | '+j.detalhe:''));
      return 'data:audio/mpeg;base64,'+j.audioContent})
  }).then(function(u){clearTimeout(vig);return u},function(e){clearTimeout(vig);throw e});
}
/* Falha pontual: repete (até 3 vezes) o pedido da MESMA voz, em vez de trocar de locutor. */
var audios=new Map();
function pedeAudio(txt,sinal,n){
  n=n==null?3:n;
  var chave=langTts()+txt;
  if(audios.has(chave))return Promise.resolve(audios.get(chave));
  return pedeAudio1(txt,sinal).then(function(u){if(audios.size>30)audios.clear();audios.set(chave,u);return u}).catch(function(e){
    if((sinal&&sinal.aborted)||n<=1)throw e;
    return new Promise(function(r){setTimeout(r,350)}).then(function(){return pedeAudio(txt,sinal,n-1)});
  });
}
/* iPhone (Safari 16.4+): define a rota do áudio. 'playback' devolve a voz ao viva-voz. */
function sessaoAudio(tipoSessao){try{if(navigator.audioSession)navigator.audioSession.type=tipoSessao}catch(e){}}
function tocaUrl(url){
  return new Promise(function(ok,erro){
    var vig=setTimeout(function(){erro(new Error('audio_nao_iniciou'))},8000);
    player.onplaying=function(){clearTimeout(vig);pLiberado=true;ouviu=true;
      /* se o celular não avisar o fim do áudio, segue mesmo assim para não travar a conversa */
      vig=setTimeout(ok,(isFinite(player.duration)?player.duration*1000:15000)+2500);estado('Falando…');$('#cj-orb').classList.add('fala')};
    player.onended=function(){clearTimeout(vig);apresentado=true;ok()};
    player.onerror=function(){clearTimeout(vig);erro(new Error('audio'))};
    if(!ouvindo)sessaoAudio('playback');
    player.src=url;var pr=player.play();if(pr&&pr.catch)pr.catch(function(e){clearTimeout(vig);erro(e)});
  });
}
/* Fila de fala: cada frase é pedida ao /api/tts assim que chega e tocada na ordem, sempre com a mesma voz. */
function novaFala(){
  calaVoz();var meu=++sessao,ac=ctl=(window.AbortController?new AbortController():null),sinal=ac?ac.signal:undefined;
  var cadeia=Promise.resolve(),bv=$('#cj-voz');if(bv)bv.textContent='🔊 Voz';
  falando=true;
  return {
    add:function(t){
      t=limpaFala(t);if(!t||!voz||!aberto||meu!==sessao)return;
      frases(t).forEach(function(p){
        var req=pedeAudio(p,sinal);req.catch(function(){});
        cadeia=cadeia.then(function(){
          if(meu!==sessao)return;
          return req.then(function(url){
            if(meu!==sessao)return;
            return tocaUrl(url).catch(function(e){
              if(meu!==sessao||(e&&e.name==='NotAllowedError'))throw e;
              return pedeAudio(p,sinal,2).then(function(u2){if(meu===sessao)return tocaUrl(u2)});
            });
          }).catch(function(e){
            if(meu!==sessao)return;
            if(e&&e.name==='NotAllowedError'){estado('Toque no botão dourado para me ouvir');return}
            console.error('[CAIRO voz] frase não falada (a voz não foi trocada): '+((e&&e.name==='NotAllowedError')?'o navegador bloqueou o áudio (toque na tela)':(e&&e.message)||e));
            var cx=$('#cairo-m .cj');if(cx)cx.classList.add('txt');if(!avisouFalha){avisouFalha=true;msg('e','Falhou o áudio de uma frase. O texto segue na tela e a voz volta na próxima.')}
          });
        });
      });
    },
    fecha:function(){cadeia.then(function(){
      if(meu!==sessao)return;falando=false;$('#cj-orb').classList.remove('fala');
      if(conversa&&aberto&&!cutucado)aguardar();
      if(conversa&&aberto)setTimeout(function(){if(meu===sessao&&conversa&&aberto)mic()},700);
    })}
  };
}
function mic(){
  if(!SR||ouvindo||ocupado||!aberto||falando)return;calaVoz();
  try{rec=new SR();rec.lang=lang;rec.interimResults=true;rec.continuous=false;var fin='',ouvido='',pausa,este=rec;
    rec.onstart=function(){falhasMic=0;ouvindo=true;estado('Estou ouvindo…');var o=$('#cj-orb');if(o)o.classList.add('on');var b=$('#cj-mic');if(b)b.classList.add('on')};
    rec.onresult=function(e){clearTimeout(relogio);var t='';for(var i=0;i<e.results.length;i++){t+=e.results[i][0].transcript;if(e.results[i].isFinal)fin=t}ouvido=t;var inp=$('#cj-in');if(inp)inp.value=t;clearTimeout(pausa);pausa=setTimeout(function(){try{este.stop()}catch(x){}},1800)};
    rec.onerror=function(e){ouvindo=false;sessaoAudio('playback');if(e.error!=='no-speech'&&e.error!=='aborted'&&(e.error==='not-allowed'||e.error==='service-not-allowed'||++falhasMic>=3))setTimeout(semVoz,0);var b=$('#cj-mic');if(b)b.classList.remove('on');if(e.error==='not-allowed'||e.error==='service-not-allowed'){conversa=false;var c=$('#cj-conv');if(c)c.classList.remove('on');msg('e','Permita o uso do microfone no navegador para falar com o CAIRO.')}};
    rec.onend=function(){clearTimeout(pausa);if(este!==rec||este.descarta)return;ouvindo=false;sessaoAudio('playback');var o=$('#cj-orb');if(o)o.classList.remove('on');estado('Toque para falar');var b=$('#cj-mic');if(b)b.classList.remove('on');var inp=$('#cj-in');var t=(fin||ouvido).trim();if(t&&aberto){if(inp)inp.value='';enviar(t)}else if(conversa&&aberto&&!ocupado)setTimeout(mic,800)};
    sessaoAudio('auto');rec.start()}catch(e){ouvindo=false;sessaoAudio('playback')}
}
function paraMic(){try{if(rec){rec.descarta=true;rec.abort()}}catch(e){}ouvindo=false;var b=$('#cj-mic');if(b)b.classList.remove('on');var o=$('#cj-orb');if(o)o.classList.remove('on')}


/* ── conversa com a IA ── */
async function enviar(txt) {
  txt = String(txt || '').trim(); if (!txt || ocupado) return;
  destrava(); apresentado = true; cutucado = false; clearTimeout(relogio);
  $('#cj-in').value = ''; calaVoz(); paraMic(); $('#cj-ac').replaceChildren();
  document.body.classList.add('em-ligacao'); $('#cj-orb').textContent = '🎙️';
  estado('Um instante…'); msg('u', txt); ocupado = true;
  const atual = mensagens, esp = msg('a', '…');
  try {
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tipo: perfil(), empresa, mensagens: [...atual, { de: 'cliente', texto: txt }] }), signal: AbortSignal.timeout(30000) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.texto) throw new Error(j.erro || 'Não consegui responder agora. Tente novamente em instantes.');
    if (atual !== mensagens) return;
    const g = /\[\[lang:([A-Za-z]{2,3}(?:-[A-Za-z0-9]{2,4})?)\]\]/.exec(j.texto); if (g) lang = g[1];
    const bruto = j.texto.replace(/\[\[lang:[^\]]*\]\]/g, '');
    const pedido = bruto.match(/\[PEDIDO\]([\s\S]*?)\[\/PEDIDO\]/);
    const fala = bruto.replace(/\[PEDIDO\][\s\S]*?\[\/PEDIDO\]/, '').trim() || 'Confira e envie seu pedido.';
    esp.textContent = fala; atual.push({ de: 'cliente', texto: txt }, { de: 'agente', texto: bruto });
    $('#cairo-l').scrollTop = $('#cairo-l').scrollHeight; estado('');
    if (pedido) {
      const resumo = pedido[1].trim(); conversa = false; marcar();
      acao(empresa.whatsapp ? '📲 Enviar pelo WhatsApp' : '📋 Copiar resumo do pedido', () => whats(resumo));
    }
    falarTudo(fala);
  } catch (e) {
    if (atual !== mensagens) return;
    esp.className = 'mg e'; esp.textContent = e.name === 'TimeoutError' ? 'A resposta demorou. Toque em enviar para tentar de novo.' : e.message;
    estado(esp.textContent); $('#cj-in').value = txt; if (conversa) setTimeout(() => { $('#cj-in').value = ''; mic(); }, 1500);
  } finally { ocupado = false; }
}

/* ── tela ── */
// Cliente: funciona como uma ligação. Um toque para atender; depois o Cairo fala e escuta sozinho.
let falhasMic = 0;
const emLigacao = () => document.body.classList.contains('em-ligacao');
function semVoz() { conversa = false; document.body.classList.add('semvoz'); estado('Escreva sua mensagem abaixo.'); }
function telaLigacao() {
  document.body.classList.remove('em-ligacao', 'semvoz');
  $('#cj-orb').textContent = '📞'; $('#cj-orb').setAttribute('aria-label', 'Falar com o Cairo');
  estado('Toque na tela para me ouvir');
}
function atender() {
  document.body.classList.add('em-ligacao');
  $('#cj-orb').textContent = '🎙️'; $('#cj-orb').setAttribute('aria-label', 'Falar com o Cairo');
  destrava(); apresentado = true; voz = true; conversa = !!SR; falhasMic = 0; estado('Conectando…');
  if (!ouviu) apresentar(); else if (!falando) mic();
  if (!SR) semVoz();
}
function marcar() { $('#cj-conv').classList.toggle('on', conversa); $('#cj-voz').classList.toggle('on', voz); }
function apresentar() { falarTudo(saudacao()); }
function iniciar() {
  clearTimeout(relogio); calaVoz(); paraMic();
  mensagens = []; ouviu = false; apresentado = false; cutucado = false; conversa = false; voz = true; lang = 'pt-BR';
  document.body.dataset.tipo = tipo; document.title = empresa.nome + ' · CAIRO';
  $('#nome').textContent = empresa.nome; $('#cargo').textContent = TELA[perfil()].cargo; // O link de cliente (#c= sem ?dono) abre limpo; nos demais o botão de programar fica à vista.
  $('#editar').hidden = presente();
  document.body.classList.add('cliente');
  const botao = (texto, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = texto; b.onclick = fn; return b; };
  $('#sugestoes').replaceChildren(botao('📖 ' + TELA[perfil()].ver, mostrarItens), ...TELA[perfil()].chips.map(c => botao(c, () => enviar(c))));
  // Seletor dos 3 agentes: some nos links de presente/cliente (com #c=).
  $('#ficha').elements.ramo.replaceChildren(...RAMOS[tipo].map(r => new Option(r)));
  $('#agentes').hidden = presente();
  for (const a of document.querySelectorAll('#agentes a')) {
    const t = a.pathname.slice(1);
    a.href = '/' + t + (dono ? '?dono' : '');
    if (t === tipo) a.setAttribute('aria-current', 'page');
  }
  $('#cairo-l').textContent = ''; $('#cj-ac').replaceChildren(); msg('a', saudacao()); marcar();
  estado('Toque na tela para me ouvir');
  if (!SR) { $('#cj-mic').hidden = $('#cj-conv').hidden = true; }
  telaLigacao();
}
function mostrarItens() {
  conversa = false; marcar(); calaVoz(); paraMic();
  $('#lista').replaceChildren(...empresa.itens.split('\n').filter(l => l.trim()).map(linha => {
    const categoria = linha.match(/^\[(.+)\]$/);
    const el = document.createElement(categoria ? 'h3' : 'div');
    const [item, ...desc] = categoria ? [categoria[1]] : linha.split(' | ');
    el.textContent = item;
    if (desc.length) { const s = document.createElement('small'); s.textContent = desc.join(' | '); el.append(s); }
    return el;
  }));
  $('#cardapio').showModal();
}
$('#desligar').onclick = () => iniciar();
$('#cj-orb').onclick = () => {
  destrava(); clearTimeout(relogio);
  { // ninguém precisa ligar ou desligar o microfone
    if (!emLigacao()) return atender();
    if (SR && !ocupado) { conversa = true; document.body.classList.remove('semvoz'); if (falando) calaVoz(); mic(); }
    return;
  }
  if (ouvindo) { conversa = false; marcar(); paraMic(); estado('Toque para falar'); return; }
  conversa = !!SR; voz = true; marcar();
  // 1º toque: o Cairo se apresenta em voz alta e depois escuta
  if (!apresentado) { apresentado = true; apresentar(); return; }
  if (falando) calaVoz();
  mic();
};
$('#cairo-m .cj').addEventListener('click', e => {
  if (e.target.closest('button,input,textarea,a,dialog')) return;
  if (!emLigacao()) return atender();
  if (SR && apresentado && !ouvindo && !falando && !ocupado) { destrava(); conversa = true; marcar(); mic(); }
});
$('#cj-mic').onclick = () => { if (ouvindo) { conversa = false; marcar(); try { rec.stop(); } catch {} } else { calaVoz(); mic(); } };
$('#cj-conv').onclick = () => { conversa = !conversa; if (conversa) { voz = true; calaVoz(); mic(); } else paraMic(); marcar(); };
$('#cj-voz').onclick = () => { voz = !voz; if (!voz) calaVoz(); marcar(); };
$('#cj-wa').onclick = $('#fechar-wa').onclick = () => whats('');
$('#cj-nova').onclick = () => iniciar();
$('#cj-in').onfocus = () => { conversa = false; marcar(); paraMic(); calaVoz(); clearTimeout(relogio); };
$('#cj-go').onclick = () => { conversa = false; marcar(); enviar($('#cj-in').value); };
$('#cj-in').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#cj-go').click(); } };
$('#editar').onclick = () => {
  if (presente()) return;
  conversa = false; calaVoz(); paraMic(); clearTimeout(relogio); marcar();
  $('#ficha').elements.ramo.replaceChildren(...RAMOS[tipo].map(r => new Option(r)));
  for (const campo of ['nome', 'ramo', 'endereco', 'horario', 'sobre', 'itens', 'campanhas', 'comportamento', 'descontos', 'whatsapp']) $('#ficha').elements[campo].value = empresa[campo] || '';
  $('#painel').returnValue = ''; $('#painel').showModal();
};
async function salvar() {
  const f = $('#ficha').elements;
  empresa = Object.fromEntries(['nome', 'ramo', 'endereco', 'horario', 'sobre', 'itens', 'campanhas', 'comportamento', 'descontos', 'whatsapp'].map(c => [c, f[c].value]));
  empresa.nome = empresa.nome.trim();
  try { localStorage.setItem(guarda, JSON.stringify(empresa)); } catch {}
  dono = true;
  history.replaceState(null, '', await link(true));
}
$('#painel').onclose = async () => {
  if ($('#painel').returnValue !== 'salvar') return;
  await salvar(); iniciar();
};
async function copiarLink(paraDono, botao) {
  if (!$('#ficha').reportValidity()) return;
  await salvar(); iniciar();
  if (!paraDono && !empresa.whatsapp.trim()) $('#org-st').textContent = 'Atenção: sem WhatsApp cadastrado, o presente não consegue enviar pedidos.';
  copiar(await link(paraDono), botao);
}
$('#copiar').onclick = () => copiarLink(false, $('#copiar'));
$('#copiarCliente').onclick = () => copiarLink(true, $('#copiarCliente'));
$('#divulgar').onclick = async () => {
  if (!$('#ficha').reportValidity()) return;
  await salvar(); iniciar();
  const texto = `${empresa.nome}\n${empresa.campanhas}\n\nFale com o nosso atendente: ${await link(false)}`;
  window.open('https://wa.me/?text=' + encodeURIComponent(texto), '_blank') || copiar(texto, $('#divulgar'));
};
// O Cairo lê o cardápio (foto, PDF ou texto colado) e preenche o campo de itens.
async function lerArquivo(f) {
  const url = d => new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = erro; r.readAsDataURL(d); });
  if (f.type.startsWith('image/')) {
    const img = await createImageBitmap(f), e = Math.min(1, 1800 / Math.max(img.width, img.height));
    const c = document.createElement('canvas'); c.width = img.width * e; c.height = img.height * e;
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return { mime: 'image/jpeg', dados: c.toDataURL('image/jpeg', .8).split(',')[1] };
  }
  if (f.size > 3e6) throw new Error('PDF grande demais (máximo 3 MB). Envie fotos das páginas.');
  return { mime: 'application/pdf', dados: (await url(f)).split(',')[1] };
}
$('#organizar').onclick = async () => {
  const st = $('#org-st'), campo = $('#ficha').elements.itens, f = $('#arquivo').files[0], b = $('#organizar');
  if (!f && !campo.value.trim()) return st.textContent = 'Escolha uma foto ou cole o texto primeiro.';
  b.disabled = true; st.textContent = 'Lendo…';
  try {
    const organizar = f ? { arquivo: await lerArquivo(f) } : { texto: campo.value };
    const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ organizar }), signal: AbortSignal.timeout(60000) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.texto) throw new Error(d.erro || 'Não consegui ler. Tente de novo.');
    const exemplo = campo.value === PADROES[tipo].itens;
    campo.value = f && !exemplo && campo.value.trim() ? campo.value.trim() + '\n' + d.texto : d.texto;
    $('#arquivo').value = ''; st.textContent = 'Pronto. Confira os preços e toque em Salvar.';
  } catch (e) { st.textContent = e.message; }
  b.disabled = false;
};
document.addEventListener('visibilitychange', () => { if (document.hidden) { conversa = false; marcar(); calaVoz(); paraMic(); } });

async function carregar() {
  empresa = { endereco: '', horario: '', campanhas: '', ramo: RAMOS[tipo][0], comportamento: '', descontos: '', ...PADROES[tipo] }; delete empresa.saudacao;
  try {
    const h = location.hash.match(/^#[cp]=(.+)$/);
    const salvo = h ? await descompactar(h[1]) : JSON.parse(localStorage.getItem(guarda));
    for (const campo in empresa) if (typeof salvo?.[campo] === 'string') empresa[campo] = salvo[campo];
  } catch { if (location.hash) alert('Este link está incompleto. Peça para enviarem novamente.'); }
  iniciar();
}
window.onhashchange = carregar;
carregar().then(() => falarTudo(saudacao()));
