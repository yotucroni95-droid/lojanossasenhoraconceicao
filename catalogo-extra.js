// Produtos incluídos à mão em 01/12/2026 (cozinhas MGM, Tuboarte, Panan; Mesa Itália em 02/12) e ajustes de produtos já publicados.
// O banco (painel) é a fonte principal; este arquivo é a cópia de segurança usada se o banco não responder.
// SQL para o banco: node ferramentas/sql-produtos.mjs
export const produtosNovos = [
 {
  "id": "aereo-brilhante-120-reflecta",
  "ref": "NSC-301",
  "fabricante": "MGM",
  "name": "Armário aéreo Brilhante 1,20 m com 2 portas Reflecta",
  "category": "cozinha",
  "description": "Aéreo da cozinha modulada Brilhante, 100% MDF: 2 portas com vidro reflecta e 3 nichos abertos ao lado. Monte a sua cozinha peça por peça, combinando os módulos da linha.",
  "details": [
   "Cozinha modulada Brilhante · vendido por peça",
   "2 portas com vidro reflecta + 3 nichos",
   "Puxadores em ABS na cor gold",
   "100% MDF",
   "Cód. fabricante 33001"
  ],
  "images": [
   {
    "src": "assets/catalogo/mgm-brilhante-aereo-120-interno.jpg",
    "tipo": "catalogo",
    "alt": "Aéreo Brilhante 1,20 m sem as portas: divisão interna"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-platina",
    "name": "Cinamomo / Platina",
    "color": "#b5b5b8",
    "image": "assets/catalogo/mgm-brilhante-aereo-120-platina.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 120,
     "altura": 78,
     "profundidade": 32
    },
    "atributos": {
     "acabamento": "Cinamomo / Platina"
    }
   }
  ],
  "fontes": [
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "modelo, medidas e cores",
    "pagina": "22"
   }
  ]
 },
 {
  "id": "aereo-brilhante-80-geladeira",
  "ref": "NSC-302",
  "fabricante": "MGM",
  "name": "Armário aéreo Brilhante 80 cm para geladeira",
  "category": "cozinha",
  "description": "Aéreo da linha Brilhante para instalar sobre a geladeira: 80 cm de largura e porta basculante que abre para cima. Aproveita o espaço acima do refrigerador.",
  "details": [
   "Cozinha modulada Brilhante · vendido por peça",
   "1 porta basculante",
   "Para instalar sobre a geladeira",
   "100% MDF",
   "Cód. fabricante 28523"
  ],
  "images": [
   {
    "src": "assets/catalogo/mgm-aereo-geladeira-interno.jpg",
    "tipo": "catalogo",
    "alt": "Aéreo de geladeira sem a porta: espaço interno"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-platina",
    "name": "Cinamomo / Platina",
    "color": "#b5b5b8",
    "image": "assets/catalogo/mgm-brilhante-aereo-geladeira-platina.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 80,
     "altura": 34,
     "profundidade": 32
    },
    "atributos": {
     "acabamento": "Cinamomo / Platina"
    }
   },
   {
    "id": "cinamomo-titanio",
    "name": "Cinamomo / Titânio",
    "color": "#4b4f55",
    "image": "assets/catalogo/mgm-brilhante-aereo-geladeira-titanio.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 80,
     "altura": 34,
     "profundidade": 32
    },
    "atributos": {
     "acabamento": "Cinamomo / Titânio"
    }
   }
  ],
  "fontes": [
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "modelo, medidas e cores",
    "pagina": "22"
   }
  ],
  "conflitos": [
   {
    "campo": "cor",
    "nota": "Catálogo MGM lista Off White e Platina para este módulo; Titânio entrou pela foto enviada pela loja. Confirmar com o fornecedor."
   }
  ]
 },
 {
  "id": "torre-quente-brilhante-70-1-forno",
  "ref": "NSC-303",
  "fabricante": "MGM",
  "name": "Torre quente Brilhante 70 cm para 1 forno",
  "category": "cozinha",
  "description": "Torre quente da linha Brilhante com 4 portas e nicho para forno ou micro-ondas embutido. Deixa o forno na altura certa e guarda panelas e mantimentos em cima e embaixo.",
  "details": [
   "Cozinha modulada Brilhante · vendido por peça",
   "4 portas e nicho para 1 forno",
   "Portas com dobradiças slow motion (fechamento suave)",
   "100% MDF",
   "Cód. fabricante 28524"
  ],
  "images": [],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-platina",
    "name": "Cinamomo / Platina",
    "color": "#b5b5b8",
    "image": "assets/catalogo/mgm-brilhante-torre-1-forno-platina.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Cinamomo / Platina"
    }
   }
  ],
  "fontes": [
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "modelo, medidas e cores",
    "pagina": "23"
   }
  ]
 },
 {
  "id": "torre-quente-brilhante-70-cristaleira",
  "ref": "NSC-304",
  "fabricante": "MGM",
  "name": "Torre quente cristaleira Brilhante 70 cm",
  "category": "cozinha",
  "description": "Torre quente da linha Brilhante com cristaleira no alto (2 portas com vidro reflecta), nicho para forno ou micro-ondas e 2 portas embaixo. Expõe as louças e organiza o forno em um só módulo.",
  "details": [
   "Cozinha modulada Brilhante · vendido por peça",
   "2 portas com vidro reflecta, nicho para forno e 2 portas",
   "100% MDF",
   "Cód. fabricante 32627"
  ],
  "images": [],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/mgm-brilhante-torre-cristaleira-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   },
   {
    "id": "cinamomo-titanio",
    "name": "Cinamomo / Titânio",
    "color": "#4b4f55",
    "image": "assets/catalogo/mgm-brilhante-torre-cristaleira-titanio.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Cinamomo / Titânio"
    }
   }
  ],
  "fontes": [
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "modelo, medidas e cores",
    "pagina": "23"
   }
  ]
 },
 {
  "id": "cristaleira-mgm-reflecta-led-70",
  "ref": "NSC-305",
  "fabricante": "MGM",
  "name": "Cristaleira Reflecta com LED 70 cm",
  "category": "cozinha",
  "description": "Cristaleira alta com 2 portas de vidro reflecta e iluminação em LED nas prateleiras. Combina com as cozinhas moduladas Brilhante e Divina e valoriza taças e louças.",
  "details": [
   "Cozinhas moduladas Brilhante e Divina · vendido por peça",
   "2 portas com vidro reflecta",
   "Iluminação em LED",
   "100% MDF",
   "Cód. fabricante 36624"
  ],
  "images": [
   {
    "src": "assets/catalogo/mgm-cristaleira-led-70-interno.jpg",
    "tipo": "catalogo",
    "alt": "Cristaleira com LED aberta: altura de cada prateleira"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/mgm-cristaleira-led-70-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   },
   {
    "id": "cinamomo-titanio",
    "name": "Cinamomo / Titânio",
    "color": "#4b4f55",
    "image": "assets/catalogo/mgm-cristaleira-led-70-titanio.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Cinamomo / Titânio"
    }
   }
  ],
  "fontes": [
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "modelo, medidas e cores",
    "pagina": "23"
   },
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "modelo, medidas e cores",
    "pagina": "35"
   }
  ]
 },
 {
  "id": "mesa-jantar-manoela",
  "ref": "NSC-306",
  "fabricante": "Tuboarte",
  "name": "Mesa de jantar Manoela",
  "category": "jantar",
  "description": "Lançamento Tuboarte: mesa de jantar com base canelada e tampo em MDF de 1,61 m, para até 6 cadeiras. Visual atual, com a base ripada em destaque.",
  "details": [
   "Tampo em MDF",
   "Base canelada",
   "Lugares para até 6 cadeiras",
   "Cadeiras das fotos (Olivia, Bella, Eduarda) consultadas à parte"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-manoela-arte.jpg",
    "tipo": "catalogo",
    "alt": "Mesa Manoela: medidas e combinações de cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "canelado-freijo",
    "name": "Base canelado freijó · tampo freijó",
    "color": "#c8955f",
    "image": "assets/catalogo/tb-manoela.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 161.4,
     "altura": 80.7,
     "profundidade": 81.4
    },
    "atributos": {
     "acabamento": "Base canelado freijó · tampo freijó"
    }
   },
   {
    "id": "canelado-off-white",
    "name": "Base canelado off white · tampo off white",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-manoela-arte.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 161.4,
     "altura": 80.7,
     "profundidade": 81.4
    },
    "atributos": {
     "acabamento": "Base canelado off white · tampo off white"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "comoda-star-tuboarte",
  "ref": "NSC-307",
  "fabricante": "Tuboarte",
  "name": "Cômoda Star",
  "category": "quarto",
  "description": "Cômoda Star da Tuboarte com 4 gavetas e nicho aberto no alto para livros e objetos. Compacta, com 51 cm de largura, cabe ao lado da cama ou no closet.",
  "details": [
   "4 gavetas e 1 nicho",
   "Puxadores na cor cobre",
   "Pés torneados"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-comoda-star-arte.jpg",
    "tipo": "catalogo",
    "alt": "Cômoda Star: medidas e cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo-off-white",
    "name": "Freijó / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-comoda-star-freijo-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 51.2,
     "altura": 93,
     "profundidade": 41.6
    },
    "atributos": {
     "acabamento": "Freijó / Off White"
    }
   },
   {
    "id": "freijo",
    "name": "Freijó",
    "color": "#c8955f",
    "image": "assets/catalogo/tb-comoda-star-freijo.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 51.2,
     "altura": 93,
     "profundidade": 41.6
    },
    "atributos": {
     "acabamento": "Freijó"
    }
   },
   {
    "id": "branco",
    "name": "Branco",
    "color": "#f4f4f2",
    "image": "assets/catalogo/tb-comoda-star-branco.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 51.2,
     "altura": 93,
     "profundidade": 41.6
    },
    "atributos": {
     "acabamento": "Branco"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "painel-eliza-tuboarte",
  "ref": "NSC-308",
  "fabricante": "Tuboarte",
  "name": "Painel para TV Eliza",
  "category": "sala",
  "description": "Lançamento Tuboarte: painel para TV de até 55\" com prateleira superior. Combina com o rack Emily.",
  "details": [
   "Suporta TV de até 55\"",
   "Prateleira superior",
   "Combina com o rack Emily"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-eliza-emily-arte.jpg",
    "tipo": "catalogo",
    "alt": "Painel Eliza e rack Emily: medidas e cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo",
    "name": "Freijó",
    "color": "#c8955f",
    "image": "assets/catalogo/tb-eliza-emily.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 150,
     "altura": 108,
     "profundidade": 20.7
    },
    "atributos": {
     "acabamento": "Freijó"
    }
   },
   {
    "id": "off-white",
    "name": "Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-eliza-emily-arte.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 150,
     "altura": 108,
     "profundidade": 20.7
    },
    "atributos": {
     "acabamento": "Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "rack-emily-tuboarte",
  "ref": "NSC-309",
  "fabricante": "Tuboarte",
  "name": "Rack Emily",
  "category": "sala",
  "description": "Lançamento Tuboarte: rack de 1,50 m com 2 portas, nichos abertos e pés palito. Combina com o painel Eliza.",
  "details": [
   "2 portas e nichos abertos",
   "Pés palito",
   "Combina com o painel Eliza"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-eliza-emily-arte.jpg",
    "tipo": "catalogo",
    "alt": "Painel Eliza e rack Emily: medidas e cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo-off-white-rippas",
    "name": "Freijó / Off White / Rippas",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-eliza-emily.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 150,
     "altura": 59.1,
     "profundidade": 39.4
    },
    "atributos": {
     "acabamento": "Freijó / Off White / Rippas"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "buffet-dubai-tuboarte",
  "ref": "NSC-310",
  "fabricante": "Tuboarte",
  "name": "Buffet Dubai",
  "category": "jantar",
  "description": "Buffet Dubai da Tuboarte com 3 gavetas e 3 portas, 1,57 m de largura e pés palito. Guarda louças e toalhas e serve de apoio na sala de jantar.",
  "details": [
   "3 gavetas e 3 portas",
   "Pés palito"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-dubai-arte.jpg",
    "tipo": "catalogo",
    "alt": "Buffet Dubai: medidas e cor"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo-off-white",
    "name": "Freijó / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-dubai.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 157.4,
     "altura": 95.8,
     "profundidade": 46.3
    },
    "atributos": {
     "acabamento": "Freijó / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "cozinha-larissa-tuboarte",
  "ref": "NSC-311",
  "fabricante": "Tuboarte",
  "name": "Cozinha Larissa",
  "category": "cozinha",
  "description": "Cozinha completa Larissa da Tuboarte, com 2,70 m: paneleiro com cristaleira e nicho para micro-ondas, aéreos, balcão com gavetas e adega. Pintura touch e excelente divisão interna.",
  "details": [
   "2,70 m de composição",
   "Pintura touch",
   "Divisor de talheres",
   "Corrediças telescópicas",
   "Puxadores na cor cobre"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-larissa-arte.jpg",
    "tipo": "catalogo",
    "alt": "Cozinha Larissa: medidas, cores e detalhes"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo-off-white",
    "name": "Freijó / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-larissa-freijo-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 270,
     "altura": 211.5,
     "profundidade": 45.2
    },
    "atributos": {
     "acabamento": "Freijó / Off White"
    }
   },
   {
    "id": "freijo-cinza",
    "name": "Freijó / Cinza",
    "color": "#b9bcbd",
    "image": "assets/catalogo/tb-larissa-freijo-cinza.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 270,
     "altura": 211.5,
     "profundidade": 45.2
    },
    "atributos": {
     "acabamento": "Freijó / Cinza"
    }
   },
   {
    "id": "freijo-canelado",
    "name": "Freijó / Canelado",
    "color": "#c8955f",
    "image": "assets/catalogo/tb-larissa-freijo-canelado.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 270,
     "altura": 211.5,
     "profundidade": 45.2
    },
    "atributos": {
     "acabamento": "Freijó / Canelado"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "roupeiro-star-6p-tuboarte",
  "ref": "NSC-312",
  "fabricante": "Tuboarte",
  "name": "Roupeiro Star 6 portas",
  "category": "quarto",
  "description": "Roupeiro Star da Tuboarte com 6 portas e 2 gavetas, em 1,48 m de largura. Cabideiros de madeira revestidos e corrediças telescópicas.",
  "details": [
   "6 portas e 2 gavetas",
   "Cabideiros de madeira revestidos",
   "Corrediças telescópicas",
   "Pés em PVC"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-star-6p-interno.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Star 6 portas aberto: divisão interna"
   },
   {
    "src": "assets/catalogo/tb-star-6p-arte.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Star 6 portas: medidas e cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo-off-white",
    "name": "Freijó / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-star-6p.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 148.2,
     "altura": 188,
     "profundidade": 41.3
    },
    "atributos": {
     "acabamento": "Freijó / Off White"
    }
   },
   {
    "id": "freijo-rippas",
    "name": "Freijó / Rippas",
    "color": "#c8955f",
    "image": "assets/catalogo/tb-star-6p-arte.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 148.2,
     "altura": 188,
     "profundidade": 41.3
    },
    "atributos": {
     "acabamento": "Freijó / Rippas"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "roupeiro-star-4p-tuboarte",
  "ref": "NSC-313",
  "fabricante": "Tuboarte",
  "name": "Roupeiro Star 4 portas",
  "category": "quarto",
  "description": "Roupeiro Star da Tuboarte com 4 portas e 2 gavetas, em 99 cm de largura: ideal para quartos menores. Portas ripadas na versão Rippas.",
  "details": [
   "4 portas e 2 gavetas",
   "Cabideiros de madeira revestidos",
   "Corrediças telescópicas",
   "Pés em PVC"
  ],
  "images": [
   {
    "src": "assets/catalogo/tb-star-4p-interno.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Star 4 portas aberto: divisão interna"
   },
   {
    "src": "assets/catalogo/tb-star-4p-arte.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Star 4 portas: medidas e cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "freijo-rippas",
    "name": "Freijó / Rippas",
    "color": "#c8955f",
    "image": "assets/catalogo/tb-star-4p.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 99.2,
     "altura": 188,
     "profundidade": 41.3
    },
    "atributos": {
     "acabamento": "Freijó / Rippas"
    }
   },
   {
    "id": "freijo-off-white",
    "name": "Freijó / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/tb-star-4p-arte.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 99.2,
     "altura": 188,
     "profundidade": 41.3
    },
    "atributos": {
     "acabamento": "Freijó / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Tuboarte enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "roupeiro-julia-panan",
  "ref": "NSC-314",
  "fabricante": "Panan",
  "name": "Roupeiro Júlia 4 portas",
  "category": "quarto",
  "description": "Lançamento Panan, 100% MDF: roupeiro Júlia com 4 portas em baixo relevo, 3 gavetas e moldura superior com detalhe ripado. Puxadores grandes na cor dourado fosco.",
  "details": [
   "4 portas e 3 gavetas",
   "Gavetas com corrediças telescópicas e cava usinada",
   "Moldura superior ripada",
   "Puxadores dourado fosco",
   "Altura 231 cm com pés (226 cm sem pés)",
   "100% MDF"
  ],
  "images": [
   {
    "src": "assets/catalogo/pn-julia-arte.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Júlia: divisão interna, medidas e cores"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-grafiato",
    "name": "Cinamomo / Grafiato",
    "color": "#a8754a",
    "image": "assets/catalogo/pn-julia.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 159.2,
     "altura": 231,
     "profundidade": 53.8
    },
    "atributos": {
     "acabamento": "Cinamomo / Grafiato"
    }
   },
   {
    "id": "jequitiba",
    "name": "Jequitibá",
    "color": "#b07a4a",
    "image": "assets/catalogo/pn-julia-arte.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 159.2,
     "altura": 231,
     "profundidade": 53.8
    },
    "atributos": {
     "acabamento": "Jequitibá"
    }
   },
   {
    "id": "branco",
    "name": "Branco",
    "color": "#f4f4f2",
    "image": "assets/catalogo/pn-julia-arte.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 159.2,
     "altura": 231,
     "profundidade": 53.8
    },
    "atributos": {
     "acabamento": "Branco"
    }
   }
  ],
  "fontes": [
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Panan enviada pela loja (WhatsApp)"
   }
  ]
 },
 {
  "id": "roupeiro-ilheus-panan",
  "ref": "NSC-315",
  "fabricante": "Panan",
  "name": "Roupeiro Ilhéus 2 portas de correr com espelho",
  "category": "quarto",
  "description": "Roupeiro casal Ilhéus da Panan em MDF, com 2 portas de correr (uma com espelho), 3 gavetas e pés. Trilho em alumínio e cabideiro para roupas longas.",
  "details": [
   "2 portas de correr, 1 com espelho",
   "3 gavetas",
   "Kit de pés",
   "Estrutura, portas e gavetas em MDF"
  ],
  "images": [
   {
    "src": "assets/catalogo/pn-ilheus-interno.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Ilhéus aberto: divisão interna"
   }
  ],
  "vitrine": true,
  "variants": [
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#a8754a",
    "image": "assets/catalogo/pn-ilheus.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 183,
     "altura": 210,
     "profundidade": 55
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "medidas",
    "url": "https://www.gazin.com.br/produto/guarda-roupa-casal-2-portas-correr-3-gavetas-ilheus-panan-roupeiro/3178/cinamomo-off-white/sem-voltagem"
   }
  ]
 },
 {
  "id": "comoda-4-gavetas-nichos",
  "ref": "NSC-316",
  "fabricante": "Panan",
  "name": "Cômoda Malu (vista sem a porta)",
  "category": "quarto",
  "description": "Esta é a Cômoda Malu da Panan fotografada sem a porta. Veja a página da Cômoda Malu.",
  "details": [
   "Mesmo produto que a Cômoda Malu"
  ],
  "images": [],
  "vitrine": false,
  "variants": [
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#a8754a",
    "image": "assets/catalogo/comoda-4-gavetas-nichos.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "foto",
    "arquivo": "foto enviada pela loja (WhatsApp)"
   }
  ],
  "conflitos": [
   {
    "campo": "modelo",
    "nota": "Identificada como Cômoda Malu (Panan) sem a porta; retirada da vitrine."
   }
  ]
 },
 {
  "id": "mesa-italia-aco-coelho",
  "ref": "NSC-317",
  "fabricante": "Aço Coelho",
  "name": "Mesa Itália com tampo e base de granito",
  "category": "jantar",
  "description": "Conjunto de jantar Itália da Aço Coelho: mesa com tampo e base central em granito e cadeiras de aço tubular com pintura epóxi martelada, assento em espuma D-23 e estofado em napa. Em versões com 6 ou 8 cadeiras, para reunir a família toda à mesa.",
  "details": [
   "Tampo em granito de 1,5 cm (145 × 75 cm na versão 6 cadeiras)",
   "Base central em granito (75 × 94,5 × 40 cm)",
   "Cadeiras em aço tubular 1.1/4\" com pintura epóxi martelada",
   "Cadeira: 106 cm de altura × 37 × 41 cm; suporta até 110 kg",
   "Assento em espuma D-23, estofado em napa; encosto em compensado",
   "Peso da mesa: cerca de 124 kg",
   "Garantia de 6 meses do fabricante",
   "Precisa de montagem (parafusos)",
   "Versão 8 cadeiras: medidas da mesa a confirmar com a equipe",
   "Não lave as cadeiras; não use produto abrasivo"
  ],
  "images": [],
  "vitrine": true,
  "variants": [
   {
    "id": "6-cadeiras",
    "name": "6 cadeiras · granito e preto martelado",
    "color": "#7d7f82",
    "image": "assets/catalogo/ac-mesa-italia-6.jpg",
    "imageTipo": "ilustrativa",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 145,
     "altura": 78,
     "profundidade": 75
    },
    "atributos": {
     "lugares": "6",
     "acabamento": "Granito · preto martelado"
    }
   },
   {
    "id": "8-cadeiras",
    "name": "8 cadeiras · granito e preto martelado",
    "color": "#7d7f82",
    "image": "assets/catalogo/ac-mesa-italia-8.jpg",
    "imageTipo": "ilustrativa",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "8",
     "acabamento": "Granito · preto martelado"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e fabricante",
    "arquivo": "fotos enviadas pela loja (WhatsApp)"
   },
   {
    "campo": "ficha técnica (versão 6 cadeiras)",
    "url": "https://www.madeiramadeira.com.br/conjunto-de-cozinha-mesa-tampo-em-granito-italia-6-cadeiras-684189.html"
   }
  ],
  "conflitos": [
   {
    "campo": "medidas",
    "nota": "Versão 8 cadeiras sem ficha publicada: confirmar medidas da mesa com a Aço Coelho."
   }
  ]
 },
 {
  "id": "mesa-safira-premium",
  "ref": "NSC-318",
  "fabricante": "Manoval",
  "name": "Mesa Safira Premium com cadeiras estofadas",
  "category": "jantar",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Conjunto de jantar Safira, da linha Premium: tampo off white de acabamento liso e fácil de limpar, sobre estrutura de madeira em tom natural, com cadeiras de assento e encosto estofados em tecido bege. Disponível com 4 ou 6 cadeiras.",
  "details": [
   "Tampo off white liso",
   "Estrutura e pés em madeira, tom natural",
   "Cadeiras com assento e encosto estofados em tecido bege",
   "Versões com 4 ou 6 cadeiras",
   "Linha Premium",
   "Medidas: confirme com a equipe pelo WhatsApp"
  ],
  "images": [],
  "variants": [
   {
    "id": "4-cadeiras",
    "name": "4 cadeiras · off white e madeira",
    "color": "#e9e6dc",
    "image": "assets/catalogo/mesa-safira-4.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "4",
     "acabamento": "Off white · madeira natural"
    }
   },
   {
    "id": "6-cadeiras",
    "name": "6 cadeiras · off white e madeira",
    "color": "#e9e6dc",
    "image": "assets/catalogo/mesa-safira-6.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "6",
     "acabamento": "Off white · madeira natural"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "foto 6 cadeiras",
    "arquivo": "foto tirada na loja (etiqueta de preço borrada)"
   }
  ],
  "conflitos": [
   {
    "campo": "medidas e fabricante",
    "nota": "Sem ficha publicada. A loja indicou \"mesas de madeira Manoval\" antes desta foto; confirmar medidas com o fabricante."
   }
  ]
 },
 {
  "id": "mesa-madri-manoval",
  "ref": "NSC-319",
  "fabricante": "Manoval",
  "name": "Mesa Madri 100% madeira",
  "category": "jantar",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Conjunto de jantar Madri, da linha Premium da Manoval, feito 100% em madeira de reflorestamento: tampo em réguas de madeira e cadeiras com encosto de ripas verticais. Um visual rústico e resistente, com 4 ou 6 cadeiras.",
  "details": [
   "100% madeira de reflorestamento (selo do fabricante)",
   "Tampo em réguas de madeira",
   "Cadeiras com encosto de ripas verticais e assento de madeira",
   "Cadeira: 98 cm de altura × 40 cm de largura × 46 cm de profundidade",
   "Mesa 4 lugares: 110 × 80 cm, 80 cm de altura",
   "Mesa 6 lugares: 160 × 80 cm, 80 cm de altura",
   "Linha Premium"
  ],
  "images": [],
  "variants": [
   {
    "id": "4-cadeiras",
    "name": "4 cadeiras · madeira natural",
    "color": "#b0723f",
    "image": "assets/catalogo/manoval-madri.jpg",
    "imageTipo": "ilustrativa",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 110,
     "altura": 80,
     "profundidade": 80
    },
    "atributos": {
     "lugares": "4",
     "acabamento": "Madeira natural"
    }
   },
   {
    "id": "6-cadeiras",
    "name": "6 cadeiras · madeira natural",
    "color": "#b0723f",
    "image": "assets/catalogo/manoval-madri.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 160,
     "altura": 80,
     "profundidade": 80
    },
    "atributos": {
     "lugares": "6",
     "acabamento": "Madeira natural"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "medidas e material",
    "arquivo": "flyer do fabricante (Manoval) enviado no grupo"
   }
  ]
 },
 {
  "id": "mesa-italia-manoval",
  "ref": "NSC-320",
  "fabricante": "Manoval",
  "name": "Mesa Itália 100% madeira com cadeiras acolchoadas",
  "category": "jantar",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Conjunto de jantar Itália da Manoval, 100% em madeira de reflorestamento, com tampo em réguas e cadeiras de encosto ripado e assento acolchoado em tecido marrom escuro. Clássico, aconchegante e resistente, com 4 ou 6 cadeiras.",
  "details": [
   "100% madeira de reflorestamento (selo do fabricante)",
   "Tampo em réguas de madeira",
   "Cadeiras com encosto ripado e assento acolchoado marrom escuro",
   "Cadeira: 98 cm de altura × 40 cm de largura × 46 cm de profundidade",
   "Mesa 4 lugares: 110 × 80 cm, 80 cm de altura",
   "Mesa 6 lugares: 160 × 80 cm, 80 cm de altura",
   "Não confundir com a Mesa Itália de granito (Aço Coelho)"
  ],
  "images": [],
  "variants": [
   {
    "id": "4-cadeiras",
    "name": "4 cadeiras · madeira e assento marrom",
    "color": "#c89463",
    "image": "assets/catalogo/manoval-italia.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 110,
     "altura": 80,
     "profundidade": 80
    },
    "atributos": {
     "lugares": "4",
     "acabamento": "Madeira natural · assento marrom"
    }
   },
   {
    "id": "6-cadeiras",
    "name": "6 cadeiras · madeira e assento marrom",
    "color": "#c89463",
    "image": "assets/catalogo/manoval-italia.jpg",
    "imageTipo": "ilustrativa",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 160,
     "altura": 80,
     "profundidade": 80
    },
    "atributos": {
     "lugares": "6",
     "acabamento": "Madeira natural · assento marrom"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "medidas e material",
    "arquivo": "flyer do fabricante (Manoval) enviado no grupo"
   }
  ]
 },
 {
  "id": "mesa-nevada-manoval",
  "ref": "NSC-321",
  "fabricante": "Manoval",
  "name": "Mesa Nevada com cadeiras estofadas",
  "category": "jantar",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Conjunto de jantar Nevada da Manoval: estrutura 100% em madeira, tampo em MDF de 15 mm e cadeiras com assento e encosto estofados em tecido castanho. Elegante e confortável, com 4 ou 6 cadeiras.",
  "details": [
   "Estrutura 100% madeira de reflorestamento",
   "Tampo em MDF 15 mm",
   "Cadeiras com assento e encosto estofados, tecido castanho",
   "Cadeira: 98 cm de altura × 40 cm de largura × 46 cm de profundidade",
   "Mesa 4 lugares: 110 × 80 cm, 80 cm de altura",
   "Mesa 6 lugares: 160 × 80 cm, 80 cm de altura",
   "Cor: castanho"
  ],
  "images": [],
  "variants": [
   {
    "id": "4-cadeiras",
    "name": "4 cadeiras · castanho",
    "color": "#8a5a3b",
    "image": "assets/catalogo/manoval-nevada.jpg",
    "imageTipo": "ilustrativa",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 110,
     "altura": 80,
     "profundidade": 80
    },
    "atributos": {
     "lugares": "4",
     "acabamento": "Castanho"
    }
   },
   {
    "id": "6-cadeiras",
    "name": "6 cadeiras · castanho",
    "color": "#8a5a3b",
    "image": "assets/catalogo/manoval-nevada.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 160,
     "altura": 80,
     "profundidade": 80
    },
    "atributos": {
     "lugares": "6",
     "acabamento": "Castanho"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "medidas e material",
    "arquivo": "flyer do fabricante (Manoval) enviado no grupo"
   }
  ]
 },
 {
  "id": "kit-cozinha-duda-140",
  "ref": "NSC-322",
  "fabricante": "Poquema",
  "name": "Kit de cozinha Duda 1,40 m",
  "category": "cozinha",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Kit de cozinha Duda da Poquema em 1,40 m de largura: aéreo com 2 portas de correr ripadas, nichos laterais para potes e temperos, nicho central amplo para micro-ondas ou eletroportáteis e balcão com 3 portas e 1 gaveta, sobre pés. Organiza a cozinha inteira em uma só peça.",
  "details": [
   "Medidas: 140 cm de largura × 183 cm de altura × 40 cm de profundidade",
   "Aéreo com 2 portas de correr ripadas",
   "3 nichos laterais + nicho central aberto",
   "Balcão com 3 portas e 1 gaveta",
   "Pés altos que facilitam a limpeza",
   "Estrutura em MDP (linha Duda)",
   "Código do fabricante: A883"
  ],
  "images": [
   {
    "src": "assets/catalogo/poquema-kit-duda-140-ficha.jpg",
    "tipo": "catalogo",
    "alt": "Ficha do fabricante: medidas e opções de cor do Kit Duda 1,40 m"
   }
  ],
  "variants": [
   {
    "id": "damasco-off-white",
    "name": "Damasco ripado / Off White",
    "color": "#c79a6b",
    "image": "assets/catalogo/poquema-kit-duda-140.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 140,
     "altura": 183,
     "profundidade": 40
    },
    "atributos": {
     "acabamento": "Damasco / Off White"
    }
   },
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#a8754a",
    "image": "assets/catalogo/poquema-kit-duda-140.jpg",
    "imageTipo": "ilustrativa",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 140,
     "altura": 183,
     "profundidade": 40
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "medidas, código e cores",
    "arquivo": "ficha do fabricante (Poquema A883) enviada no grupo"
   },
   {
    "campo": "material da linha Duda",
    "url": "https://www.pontofrio.com.br/cozinha-compacta-duda-em-mdp-5-portas-1-gaveta-poquema-branco-preto/p/1572760674"
   }
  ]
 },
 {
  "id": "comoda-4g-poquema",
  "ref": "NSC-323",
  "fabricante": "Poquema",
  "name": "Cômoda 4 gavetas Cinamomo",
  "category": "quarto",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Cômoda 4 gavetas da Poquema (linha 867) na cor Cinamomo: compacta, com gavetas amplas em corrediças metálicas e puxadores em alça. Cabe em quartos pequenos e organiza roupas do dia a dia.",
  "details": [
   "Medidas: 59 cm de largura × 95 cm de altura × 40 cm de profundidade",
   "4 gavetas com corrediças metálicas",
   "Estrutura em MDP 12 mm",
   "Puxadores em alça e pés de plástico",
   "Cor: Cinamomo",
   "Código do fabricante: A867"
  ],
  "images": [],
  "variants": [
   {
    "id": "cinamomo",
    "name": "Cinamomo",
    "color": "#a8754a",
    "image": "assets/catalogo/comoda-4g-cinamon.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 59,
     "altura": 95,
     "profundidade": 40
    },
    "atributos": {
     "acabamento": "Cinamomo"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "medidas e código",
    "arquivo": "ficha do fabricante (Poquema A867) enviada no grupo"
   },
   {
    "campo": "material e corrediças",
    "url": "https://www.extra.com.br/comoda-867-4-gavetas-com-armario-multiuso-2-portas-pequeno-castanho-off-white-poquema/p/1572957820"
   }
  ]
 },
 {
  "id": "comoda-gavetas-porta-ripada",
  "ref": "NSC-324",
  "fabricante": "Premoli (distribuidora)",
  "name": "Cômoda com 4 gavetas e porta ripada",
  "category": "quarto",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Cômoda moderna em Damasco com frentes Off White: 4 gavetas amplas e 1 porta ripada com espaço interno, puxadores em alça grafite e pés quadrados. O ripado dá um toque atual ao quarto.",
  "details": [
   "4 gavetas com puxadores em alça grafite",
   "1 porta com frente ripada",
   "Pés quadrados",
   "Cores: Damasco / Off White / ripado",
   "Medidas: confirme com a equipe pelo WhatsApp"
  ],
  "images": [],
  "variants": [
   {
    "id": "damasco-off-white",
    "name": "Damasco / Off White · ripado",
    "color": "#c79a6b",
    "image": "assets/catalogo/comoda-4-gavetas-porta-ripada.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Damasco / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   },
   {
    "campo": "foto",
    "arquivo": "imagem da Premoli Distribuidora"
   }
  ],
  "conflitos": [
   {
    "campo": "portas e gavetas",
    "nota": "A legenda diz \"4 portas 2 gavetas\", mas a foto mostra 4 gavetas e 1 porta. Cadastrado pela foto; confirmar com a loja. Fabricante e medidas não encontrados."
   }
  ]
 },
 {
  "id": "roupeiro-toled",
  "ref": "NSC-325",
  "fabricante": null,
  "name": "Roupeiro Toled",
  "category": "quarto",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Guarda-roupa Toled com portas e 2 gavetas, em duas larguras: 4 portas (90 cm) e 6 portas (1,35 m). Interior com cabideiro, prateleiras e gavetas, nas cores Off White com amadeirado ou todo amadeirado.",
  "details": [
   "Versão 4 portas e 2 gavetas: 90 cm de largura × 1,75 m de altura × 38 cm de profundidade",
   "Versão 6 portas e 2 gavetas: 1,35 m de largura × 1,75 m de altura × 38 cm de profundidade",
   "Cabideiro, prateleiras internas e 2 gavetas",
   "Pés em madeira",
   "Medidas conforme a ficha técnica enviada pela loja"
  ],
  "images": [
   {
    "src": "assets/catalogo/roupeiro-toled-4p-ficha.jpg",
    "tipo": "catalogo",
    "alt": "Medidas internas do Roupeiro Toled 4 portas"
   },
   {
    "src": "assets/catalogo/roupeiro-toled-6p-ficha.jpg",
    "tipo": "catalogo",
    "alt": "Medidas internas do Roupeiro Toled 6 portas"
   }
  ],
  "variants": [
   {
    "id": "4p-off-white",
    "name": "4 portas · Off White",
    "color": "#ece6da",
    "image": "assets/catalogo/roupeiro-toled-4p-offwhite.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 90,
     "altura": 175,
     "profundidade": 38
    },
    "atributos": {
     "portas": "4 portas",
     "acabamento": "Off White"
    }
   },
   {
    "id": "4p-natural",
    "name": "4 portas · Amadeirado",
    "color": "#c08a4e",
    "image": "assets/catalogo/roupeiro-toled-4p-natural.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 90,
     "altura": 175,
     "profundidade": 38
    },
    "atributos": {
     "portas": "4 portas",
     "acabamento": "Amadeirado"
    }
   },
   {
    "id": "6p-natural",
    "name": "6 portas · Amadeirado",
    "color": "#c08a4e",
    "image": "assets/catalogo/roupeiro-toled-6p-natural.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 135,
     "altura": 175,
     "profundidade": 38
    },
    "atributos": {
     "portas": "6 portas",
     "acabamento": "Amadeirado"
    }
   },
   {
    "id": "6p-off-white",
    "name": "6 portas · Off White",
    "color": "#ece6da",
    "image": "assets/catalogo/roupeiro-toled-6p-offwhite.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 135,
     "altura": 175,
     "profundidade": 38
    },
    "atributos": {
     "portas": "6 portas",
     "acabamento": "Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Fabricante não identificado; nas lojas on-line o nome aparece como \"Toledo\", de vários fabricantes. Confirmar com a loja."
   }
  ]
 },
 {
  "id": "multiuso-dallas",
  "ref": "NSC-326",
  "fabricante": null,
  "name": "Armário multiuso Dallas 2 portas",
  "category": "complementos",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Armário multiuso Dallas com 2 portas e prateleiras internas: guarda mantimentos, produtos de limpeza, roupas de cama ou material de escritório. Disponível em Off White com amadeirado e todo amadeirado.",
  "details": [
   "2 portas com puxadores em alça",
   "Prateleiras internas",
   "Serve para cozinha, lavanderia, quarto ou escritório",
   "Medidas: consulte a loja"
  ],
  "images": [],
  "variants": [
   {
    "id": "off-white",
    "name": "Off White / Amadeirado",
    "color": "#ece6da",
    "image": "assets/catalogo/multiuso-dallas-offwhite.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Off White"
    }
   },
   {
    "id": "amadeirado",
    "name": "Amadeirado",
    "color": "#c08a4e",
    "image": "assets/catalogo/multiuso-dallas-natural.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Amadeirado"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Há um multiuso Dallas da San Marino (179 × 50 × 30 cm) nas lojas on-line, mas as fotos são diferentes; medidas e fabricante não confirmados."
   }
  ]
 },
 {
  "id": "painel-movie",
  "ref": "NSC-327",
  "fabricante": null,
  "name": "Painel para TV Movie",
  "category": "sala",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Painel para TV Movie em acabamento branco brilhante, com passagem para os fios da TV. Compõe o combo Movie com rack.",
  "details": [
   "Acabamento branco",
   "Furo para passagem de fios",
   "Faz parte do combo Movie (painel + rack)",
   "Medidas: consulte a loja"
  ],
  "images": [],
  "variants": [
   {
    "id": "branco",
    "name": "Branco",
    "color": "#f4f4f2",
    "image": "assets/catalogo/painel-movie.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Branco"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Fabricante e medidas não encontrados; a loja enviou só a foto do painel."
   }
  ]
 },
 {
  "id": "combo-river-jequitiba",
  "ref": "NSC-328",
  "fabricante": "Lukaliam",
  "name": "Combo Painel e Rack River Jequitibá",
  "category": "sala",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Combo River com painel ripado e rack com portas e nicho, no acabamento Jequitibá. Conjunto completo para a parede da TV, com prateleira superior.",
  "details": [
   "Painel ripado com prateleira superior e passagem de fios",
   "Rack com 2 portas, nicho central e pés palito",
   "Acabamento Jequitibá",
   "Linha River da Lukaliam: painel de 1,80 m para TV até 70\" (referência do fabricante)"
  ],
  "images": [],
  "variants": [
   {
    "id": "jequitiba",
    "name": "Jequitibá",
    "color": "#a8703f",
    "image": "assets/catalogo/combo-river-jequitiba.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Jequitibá"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "fabricante e tamanho de TV",
    "url": "https://www.extra.com.br/painel-river-18-com-led-rack-bancada-atlas-18-lukaliam-moveis/p/1572378298"
   }
  ],
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Foto tirada na loja; confirmar a largura exata do combo exposto."
   }
  ]
 },
 {
  "id": "estofado-monalisa",
  "ref": "NSC-329",
  "fabricante": null,
  "name": "Conjunto de estofados Monalisa 2 e 3 lugares",
  "category": "estofados",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Conjunto Monalisa com sofás de 2 e 3 lugares, encosto capitonê e braços largos. Disponível nas cores marrom, bege, cinza e vinho.",
  "details": [
   "Sofás de 2 e 3 lugares",
   "Encosto com costura capitonê",
   "Cores: marrom, bege, cinza e vinho",
   "Medidas: consulte a loja"
  ],
  "images": [],
  "variants": [
   {
    "id": "marrom",
    "name": "Marrom",
    "color": "#6b4a32",
    "image": "assets/catalogo/monalisa-marrom.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Marrom"
    }
   },
   {
    "id": "bege",
    "name": "Bege",
    "color": "#d8c6a8",
    "image": "assets/catalogo/monalisa-bege.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Bege"
    }
   },
   {
    "id": "cinza",
    "name": "Cinza",
    "color": "#8f8f93",
    "image": "assets/catalogo/monalisa-cinza.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Cinza"
    }
   },
   {
    "id": "vinho",
    "name": "Vinho",
    "color": "#6e1a2a",
    "image": "assets/catalogo/monalisa-vinho.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Vinho"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Fabricante e medidas não encontrados. A foto da cor cinza foi tirada na loja."
   }
  ]
 },
 {
  "id": "estofado-ravi",
  "ref": "NSC-330",
  "fabricante": "Castellar Móbile",
  "name": "Conjunto de estofados Ravi 2 e 3 lugares",
  "category": "estofados",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Conjunto Ravi com sofás de 2 e 3 lugares, braços arredondados e assento confortável. Disponível em marrom, bege, cinza e vinho.",
  "details": [
   "Sofás de 2 e 3 lugares",
   "Braços arredondados",
   "Cores: marrom, bege, cinza e vinho",
   "Linha Ravi da Castellar Móbile",
   "Medidas: consulte a loja"
  ],
  "images": [],
  "variants": [
   {
    "id": "marrom",
    "name": "Marrom",
    "color": "#6b4a32",
    "image": "assets/catalogo/ravi-marrom.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Marrom"
    }
   },
   {
    "id": "bege",
    "name": "Bege",
    "color": "#d8c6a8",
    "image": "assets/catalogo/ravi-bege.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Bege"
    }
   },
   {
    "id": "cinza",
    "name": "Cinza",
    "color": "#8f8f93",
    "image": "assets/catalogo/ravi-cinza.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Cinza"
    }
   },
   {
    "id": "vinho",
    "name": "Vinho",
    "color": "#6e1a2a",
    "image": "assets/catalogo/ravi-vinho.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Vinho"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "fabricante",
    "url": "https://www.casasbahia.com.br/sofa-fixo-ravi-3-lugares-luxo-230m-castellar-mobile-linho-azul/p/1576762505"
   }
  ]
 },
 {
  "id": "bicicleta-colli-gps-20",
  "ref": "NSC-331",
  "fabricante": "Colli Bikes",
  "name": "Bicicleta Colli GPS aro 20",
  "category": "complementos",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Bicicleta infantil Colli GPS aro 20 com 21 marchas, freio V-Brake e suspensão dupla. Indicada para crianças de 6 a 9 anos.",
  "details": [
   "Aro 20 com pneus 20 × 1,75",
   "21 marchas",
   "Freio V-Brake",
   "Suspensão dianteira e traseira",
   "Quadro de aço carbono",
   "Para ciclistas de 1,09 m a 1,42 m",
   "Cor: preto com laranja"
  ],
  "images": [],
  "variants": [
   {
    "id": "preto-laranja",
    "name": "Preto / Laranja",
    "color": "#1d1d1d",
    "image": "assets/catalogo/bicicleta-colli-gps-20.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Preto / Laranja"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "ficha técnica",
    "url": "https://www.extra.com.br/bicicleta-aro-20-colli-gps-v-brake-suspensao-full-preto-fosco-laranja-neon-15/p/1582450310"
   }
  ]
 },
 {
  "id": "tv-aiwa-32-android",
  "ref": "NSC-332",
  "fabricante": "Aiwa",
  "name": "Smart TV Aiwa 32\" Android TV",
  "category": "eletros",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Smart TV Aiwa de 32 polegadas com Android TV, tela HD IPS, HDR10 e Dolby Audio. Tem comando de voz, Wi-Fi e acesso aos principais aplicativos de streaming.",
  "details": [
   "Tela de 32\" HD (1366 × 768), painel IPS",
   "Sistema Android TV com comando de voz",
   "HDR10 e Dolby Audio",
   "Wi-Fi, 2 HDMI, USB e entrada de rede",
   "Modelo AWS-TV-32-BL-02-A"
  ],
  "images": [],
  "variants": [
   {
    "id": "preto",
    "name": "Preto",
    "color": "#1d1d1d",
    "image": "assets/catalogo/tv-aiwa-32-android.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Preto"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "ficha técnica",
    "url": "https://www.casasbahia.com.br/smart-tv-aiwa-32-quot-android-hd-comando-de-voz-dolby-hdr10/p/1582344017"
   }
  ]
 },
 {
  "id": "tv-semp-43-roku",
  "ref": "NSC-333",
  "fabricante": "Semp",
  "name": "Smart TV Semp 43\" Roku Full HD",
  "category": "eletros",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Smart TV Semp de 43 polegadas Full HD com sistema Roku TV: interface simples, Wi-Fi dual band e compatível com Google Assistente e Alexa.",
  "details": [
   "Tela de 43\" Full HD",
   "Sistema Roku TV",
   "Wi-Fi dual band",
   "3 HDMI e 1 USB",
   "Compatível com Google Assistente e Alexa",
   "Modelo 43R6500"
  ],
  "images": [],
  "variants": [
   {
    "id": "preto",
    "name": "Preto",
    "color": "#1d1d1d",
    "image": "assets/catalogo/tv-semp-43-roku.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Preto"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "ficha técnica",
    "url": "https://www.gazin.com.br/produto/6438/smart-tv-semp-led-43-full-hd-wi-fi-hdmi-usb-roku-43r6500"
   }
  ]
 },
 {
  "id": "ferro-black-decker-seco",
  "ref": "NSC-334",
  "fabricante": "Black+Decker",
  "name": "Ferro de passar a seco Black+Decker",
  "category": "eletros",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Ferro a seco clássico Black+Decker com base de alumínio polido e controle de temperatura em 7 níveis. Simples, resistente e fácil de usar.",
  "details": [
   "Ferro a seco (sem vapor)",
   "Base de alumínio polido",
   "Controle de temperatura com 7 níveis",
   "1100 W na versão 127 V",
   "Modelo VFA1110"
  ],
  "images": [],
  "variants": [
   {
    "id": "preto-cromado",
    "name": "Preto / Cromado",
    "color": "#1d1d1d",
    "image": "assets/catalogo/ferro-black-decker.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Preto / Cromado"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "ficha técnica",
    "url": "https://www.gazin.com.br/produto/ferro-de-passar-a-seco-black-decker-aluminio-polido-vfa1110/35/sem-cor/110-volts"
   }
  ]
 },
 {
  "id": "bicama-estofada",
  "ref": "NSC-335",
  "fabricante": null,
  "name": "Bicama estofada com almofadas",
  "category": "quarto",
  "vitrine": true,
  "novidade": true,
  "tag": "Novidade",
  "description": "Bicama estofada em suede marrom, com almofadas e rolos laterais: de dia é sofá, à noite vira cama. Ótima para quarto de visitas ou sala pequena.",
  "details": [
   "Estofada em suede",
   "Acompanha almofadas e rolos laterais",
   "Cor: marrom",
   "Medidas: consulte a loja"
  ],
  "images": [],
  "variants": [
   {
    "id": "marrom",
    "name": "Marrom",
    "color": "#4e3b2e",
    "image": "assets/catalogo/bicama-estofada.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "acabamento": "Marrom"
    }
   }
  ],
  "fontes": [
   {
    "campo": "fotos, nome e cores",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Foto tirada na loja (etiqueta de preço desfocada); fabricante e medidas não informados."
   }
  ]
 },
 {
  "id": "cama-box-auxiliar-cinza",
  "ref": "NSC-336",
  "name": "Cama box solteirão com auxiliar cinza",
  "fontes": [
   {
    "campo": "nome e foto",
    "arquivo": "oferta enviada pela loja no WhatsApp (30/12/2026)"
   }
  ],
  "images": [],
  "details": [
   "Cama principal com cama auxiliar embaixo",
   "Tamanho Solteirão",
   "Acabamento cinza"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "solteirao",
    "name": "Solteirão · Cinza",
    "color": "#8b8d91",
    "image": "assets/catalogo/box-auxiliar-cinza.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "tipo": "Cama com auxiliar",
     "tamanho": "Solteirão"
    },
    "imageTipo": "catalogo",
    "parcelado": null
   }
  ],
  "fabricante": null,
  "description": "Duas camas no espaço de uma: a cama auxiliar fica guardada embaixo da principal e sai quando chega visita.",
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Marca, medidas exatas e código não informados pela loja."
   }
  ]
 },
 {
  "id": "cama-box-casal-bonssonhos",
  "ref": "NSC-337",
  "name": "Cama box casal Bonssonhos",
  "fontes": [
   {
    "campo": "nome e foto",
    "arquivo": "oferta enviada pela loja no WhatsApp (30/12/2026)"
   }
  ],
  "images": [
   "assets/catalogo/box-bonssonhos.jpg"
  ],
  "details": [
   "Tamanho casal padrão",
   "Estampa floral em tons de cinza",
   "A segunda foto mostra o produto real na loja, ainda embalado"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "casal",
    "name": "Casal padrão",
    "color": "#8b8d91",
    "image": "assets/catalogo/web-000729.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "tipo": "Cama box",
     "tamanho": "Casal"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null
   }
  ],
  "fabricante": "Bonssonhos",
  "description": "Cama box casal padrão com estampa floral em tons de cinza. Opção econômica para o quarto do casal ou de hóspedes.",
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Pode ser a mesma peça de \"Cama box simples conjugada\" (cód. 000729). Confirmar código."
   }
  ]
 },
 {
  "id": "cama-box-pillow-bonsono",
  "ref": "NSC-338",
  "name": "Cama box conjugada com pillow Bonsono",
  "fontes": [
   {
    "campo": "nome e foto",
    "arquivo": "oferta enviada pela loja no WhatsApp (30/12/2026)"
   }
  ],
  "images": [
   "assets/catalogo/box-pillow-bonsono.jpg"
  ],
  "details": [
   "Colchão e base em uma peça só",
   "Pillow no tampo",
   "Tampo claro e laterais em cinza",
   "A segunda foto mostra o produto real na loja, ainda embalado"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "casal",
    "name": "Casal",
    "color": "#8b8d91",
    "image": "assets/catalogo/web-000318.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "tipo": "Cama box conjugada",
     "tamanho": "Casal"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null
   }
  ],
  "fabricante": "Bonsono",
  "description": "Cama box casal conjugada, com colchão e base em uma peça só e camada pillow no tampo.",
  "conflitos": [
   {
    "campo": "dados a confirmar",
    "nota": "Tamanho casal conforme a lista de 01/12/2026; medidas e código não informados."
   }
  ]
 }
];

export const produtosAtualizados = [
 {
  "id": "aereo-divina-120",
  "ref": "NSC-157",
  "name": "Armário aéreo Divina 120 cm",
  "fontes": [
   {
    "url": "https://www.extra.com.br/armario-aereo-120-cm-2-portas-e-2-nichos-divina-freijo/p/1567785754",
    "campo": "foto Freijó",
    "codigo": "000460"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "medidas",
    "pagina": "34"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/mgm-divina-aereo-120.jpg",
    "tipo": "catalogo",
    "alt": "Aéreo Divina 1,20 m com portas ripadas"
   },
   {
    "src": "assets/catalogo/mgm-divina-aereo-120-interno.jpg",
    "tipo": "catalogo",
    "alt": "Aéreo Divina 1,20 m sem as portas: medidas internas"
   }
  ],
  "details": [
   "Cozinha modulada Divina · vendido por peça",
   "2 portas ripadas e 2 nichos",
   "100% MDF",
   "Cód. fabricante 24457"
  ],
  "vitrine": true,
  "category": "cozinha",
  "variants": [
   {
    "id": "freijo",
    "sku": "000460",
    "name": "Freijó",
    "color": "#b88a5a",
    "image": "assets/catalogo/web-000460.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": {
     "largura": 120,
     "altura": 90,
     "profundidade": 32
    },
    "atributos": {
     "acabamento": "Freijó"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "AEREO DIVINA 120CM 2PT - FREIJO"
   }
  ],
  "fabricante": "MGM",
  "description": "Aéreo Divina com 2 portas ripadas e 2 nichos em 120 cm, acabamento freijó. Complementa a linha Divina com estilo e espaço extra."
 },
 {
  "id": "aereo-divina-80-geladeira",
  "ref": "NSC-196",
  "name": "Armário aéreo Divina 80 cm para geladeira",
  "fontes": [
   {
    "url": "https://www.madeiramadeira.com.br/armario-aereo-divina-80-cm-geladeira-1-porta-basculante-cinamomo-629136118.html",
    "campo": "foto Freijó",
    "codigo": "000461"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "medidas",
    "pagina": "34"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/mgm-divina-aereo-geladeira.jpg",
    "tipo": "catalogo",
    "alt": "Aéreo Divina 80 cm para geladeira"
   },
   {
    "src": "assets/catalogo/mgm-aereo-geladeira-interno.jpg",
    "tipo": "catalogo",
    "alt": "Aéreo de geladeira sem a porta: espaço interno"
   }
  ],
  "details": [
   "Cozinha modulada Divina · vendido por peça",
   "1 porta basculante",
   "Para instalar sobre a geladeira",
   "100% MDF",
   "Cód. fabricante 24458"
  ],
  "vitrine": true,
  "category": "cozinha",
  "variants": [
   {
    "id": "freijo",
    "sku": "000461",
    "name": "Freijó",
    "color": "#b38b5d",
    "image": "assets/catalogo/web-000461.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "largura": 80,
     "altura": 34,
     "profundidade": 32
    },
    "atributos": {
     "acabamento": "Freijó"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "AEREO DIVINA 80CM GELADEIRA 1PT BASCULANTE - FREIJO"
   }
  ],
  "fabricante": "MGM",
  "description": "Armário aéreo da linha Divina pensado para ficar sobre a geladeira: 80 cm de largura e porta basculante que facilita o acesso. Aproveita um espaço que costuma ficar vazio."
 },
 {
  "id": "torre-quente-divina-70",
  "ref": "NSC-158",
  "name": "Torre quente Divina 70 cm",
  "fontes": [
   {
    "url": "https://www.extra.com.br/torre-quente-de-cozinha-divina-1-forno-c-4-portas-70-cm-freijo-titanium-mgm/p/1564723117",
    "campo": "foto Freijó / Titanium",
    "codigo": "000463"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "arquivo": "dados-loja/catalogos/mgm-2026.pdf",
    "campo": "medidas e cores",
    "pagina": "35"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/mgm-divina-torre-1-forno-titanio.jpg",
    "tipo": "catalogo",
    "alt": "Torre quente Divina Freijó / Titanium",
    "variante": "freijo-titanium"
   }
  ],
  "details": [
   "Cozinha modulada Divina · vendido por peça",
   "4 portas e nicho para 1 forno",
   "Portas com dobradiças slow motion (fechamento suave)",
   "100% MDF",
   "Cód. fabricante 24459"
  ],
  "vitrine": true,
  "category": "cozinha",
  "variants": [
   {
    "id": "freijo-titanium",
    "sku": "000463",
    "name": "Freijó / Titanium",
    "color": "#5d6266",
    "image": "assets/catalogo/web-000463.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Freijó / Titanium"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "TORRE QUENTE DIVINA 70CM 1 FORNO 4PT - FREIJO/TITANIUM"
   },
   {
    "id": "freijo-off-white",
    "name": "Freijó / Off White",
    "color": "#ece6d8",
    "image": "assets/catalogo/mgm-divina-torre-1-forno-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 70,
     "altura": 224,
     "profundidade": 47
    },
    "atributos": {
     "acabamento": "Freijó / Off White"
    }
   }
  ],
  "fabricante": "MGM",
  "description": "Torre quente da linha Divina, com 4 portas e nicho para forno embutido em 70 cm de largura. Organiza o forno na altura certa e guarda panelas e assadeiras."
 },
 {
  "id": "roupeiro-cecilia-6p",
  "ref": "NSC-206",
  "name": "Roupeiro Cecília 6 portas",
  "fontes": [
   {
    "url": "https://www.madeiramadeira.com.br/guarda-roupa-100-mdf-panan-cecilia-6-portas-4-gavetas-com-pes-cinamomo-off-white-com-espelho-946041762.html",
    "campo": "foto Cinamomo / Off White (com kit de pés)",
    "codigo": "000395"
   },
   {
    "url": "https://www.pontofrio.com.br/guarda-roupa-casal-6-portas-c-pes-aurora-jequitiba-panan/p/1582692131",
    "campo": "imagem ilustrativa Jequitibá",
    "codigo": "000580"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "modelo, medidas e cores",
    "arquivo": "arte Panan enviada pela loja (WhatsApp)"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/pn-cecilia-cinamomo-off-white.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Cecília Cinamomo / Off White sem espelho",
    "variante": "cinamomo-off-white"
   },
   {
    "src": "assets/catalogo/pn-cecilia-arte.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Cecília: divisão interna, medidas e cores"
   }
  ],
  "details": [
   "6 portas e 6 gavetas",
   "Gavetas com corrediças telescópicas e cava usinada",
   "Puxadores em MDF revestidos na cor do produto",
   "Espelho opcional",
   "Altura 231 cm com pés (226 cm sem pés)",
   "Também fabricado em Branco e Cinamomo (sob encomenda)"
  ],
  "vitrine": true,
  "category": "quarto",
  "variants": [
   {
    "id": "cinamomo-off-white",
    "sku": "000395",
    "name": "Cinamomo / Off White (com kit de pés)",
    "color": "#a8754a",
    "image": "assets/catalogo/web-000395.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "largura": 234.6,
     "altura": 231,
     "profundidade": 55.5
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "ROUPEIRO CECILIA 6 PORTAS COM KIT 8 PES RETANGULAR"
   },
   {
    "id": "jequitiba",
    "sku": "000580",
    "name": "Jequitibá",
    "color": "#b07a4a",
    "image": "assets/catalogo/web-000580.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "largura": 234.6,
     "altura": 231,
     "profundidade": 55.5
    },
    "atributos": {
     "acabamento": "Jequitibá"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "ROUPEIRO CECÍLIA 6 PORTAS JEQUITBÁ"
   }
  ],
  "fabricante": "Panan",
  "description": "Roupeiro Cecília da Panan, 6 portas com detalhe em baixo relevo e 6 gavetas, amplo para o quarto de casal. Gavetas com corrediças telescópicas e puxadores em MDF na cor do móvel."
 },
 {
  "id": "roupeiro-clara-6p",
  "ref": "NSC-207",
  "name": "Roupeiro Clara 6 portas com espelho giratório",
  "fontes": [
   {
    "url": "https://www.casaecompanhia.com.br/roupeiro-guarda-roupas-panam-clara-6-portas-flex-com-kit-divisao-giratorio-espelho-branco",
    "campo": "foto Jequitibá",
    "codigo": "000579"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "medidas",
    "url": "https://www.madeiramadeira.com.br/roupeiro-panan-clara-flex-6-portas-3-gavetas-espelho-interior-642219655.html"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/pn-clara-interno.jpg",
    "tipo": "catalogo",
    "alt": "Roupeiro Clara aberto: espelho interno e gavetas"
   }
  ],
  "details": [
   "6 portas e 3 gavetas internas",
   "Espelho giratório interno",
   "Gavetas com corrediças telescópicas",
   "100% MDF"
  ],
  "vitrine": true,
  "category": "quarto",
  "variants": [
   {
    "id": "jequitiba",
    "sku": "000579",
    "name": "Jequitibá",
    "color": "#b07a4a",
    "image": "assets/catalogo/web-000579.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "largura": 199,
     "altura": 214,
     "profundidade": 45.7
    },
    "atributos": {
     "acabamento": "Jequitibá"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "ROUPEIRO CLARA 6 PORTAS FLEX COM ESPELHO GIRATÓRIO"
   },
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#a8754a",
    "image": "assets/catalogo/pn-clara-cinamomo-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 199,
     "altura": 214,
     "profundidade": 45.7
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   }
  ],
  "fabricante": "Panan",
  "description": "Roupeiro Clara da Panan, linha Flex: 6 portas, 3 gavetas internas e espelho giratório por dentro (de um lado espelho, do outro porta comum)."
 },
 {
  "id": "comoda-malu",
  "ref": "NSC-220",
  "name": "Cômoda Malu",
  "fontes": [
   {
    "url": "https://www.costaricacolchoes.com.br/moveis-de-quarto/comoda-malu-1-porta-e-4-gavetas-c-pes-panan_39987-S-9257.html?srsltid=AYCX9vJKXgir7_5OKQgItw7DLP",
    "campo": "foto Jequitibá",
    "codigo": "000582"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "medidas",
    "url": "https://www.gazin.com.br/produto/comoda-1-porta-4-gavetas-mdf-malu-panan/10904/cinamomooffwhite/sem-voltagem"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/comoda-4-gavetas-nichos.jpg",
    "tipo": "catalogo",
    "alt": "Cômoda Malu sem a porta: prateleiras internas",
    "variante": "cinamomo-off-white"
   }
  ],
  "details": [
   "4 gavetas e 1 porta com 2 prateleiras internas",
   "Gavetas com corrediças telescópicas",
   "Puxadores em MDF na cor do produto",
   "Pés em ABS",
   "100% MDF com pintura UV",
   "Também fabricada em Branco e Cinamomo (sob encomenda)"
  ],
  "vitrine": true,
  "category": "quarto",
  "variants": [
   {
    "id": "jequitiba",
    "sku": "000582",
    "name": "Jequitibá",
    "color": "#b07a4a",
    "image": "assets/catalogo/web-000582.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": {
     "largura": 121.1,
     "altura": 110,
     "profundidade": 46.7
    },
    "atributos": {
     "acabamento": "Jequitibá"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COMÔDA MALU JEQUITIBÁ"
   },
   {
    "id": "cinamomo-off-white",
    "name": "Cinamomo / Off White",
    "color": "#a8754a",
    "image": "assets/catalogo/pn-malu-cinamomo-off-white.jpg",
    "imageTipo": "catalogo",
    "sku": null,
    "preco": null,
    "parcelado": null,
    "estoque": null,
    "medidas": {
     "largura": 121.1,
     "altura": 110,
     "profundidade": 46.7
    },
    "atributos": {
     "acabamento": "Cinamomo / Off White"
    }
   }
  ],
  "fabricante": "Panan",
  "description": "Cômoda Malu da Panan, 100% MDF, com 4 gavetas grandes e 1 porta com prateleiras internas, ótima para sapatos e bolsas. Compacta, pensada para quartos menores."
 },
 {
  "id": "kit-cozinha-dora",
  "ref": "NSC-155",
  "fabricante": "Poquema",
  "name": "Kit de cozinha Dora com balcão",
  "category": "cozinha",
  "description": "Conjunto Dora com aéreos ripados, balcão e espaço para fogão e micro-ondas. Monta uma cozinha completa em um só pedido.",
  "details": [
   "Aéreos e balcão",
   "Espaço para micro-ondas"
  ],
  "images": [],
  "variants": [
   {
    "id": "damasco-off-white",
    "name": "Damasco ripado / Off White",
    "color": "#c79a6b",
    "image": "assets/catalogo/web-000584.jpg",
    "imageTipo": "catalogo",
    "sku": "000584",
    "descricaoLoja": "680.48 COZ.DORA CONJ.C/BALCAO DM RP/OFF",
    "preco": null,
    "parcelado": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {
     "acabamento": "Damasco / Off White"
    }
   },
   {
    "id": "damasco-off-conjunto",
    "name": "Damasco / Off White · conjunto com balcão",
    "color": "#c8a27a",
    "image": "assets/catalogo/web-000585.jpg",
    "imageTipo": "catalogo",
    "sku": "000585",
    "descricaoLoja": "680.49 COZ.DORA CONJ.C/BALCAO DM/OFF",
    "preco": null,
    "parcelado": null,
    "estoque": 3,
    "medidas": null,
    "atributos": {
     "acabamento": "Damasco / Off White"
    }
   }
  ],
  "fontes": [
   {
    "campo": "foto Damasco ripado / Off White",
    "codigo": "000584",
    "url": "https://www.extra.com.br/kit-cozinha-dora-com-balcao-damasco-ripado-off-white-poquema/p/1576374091"
   },
   {
    "campo": "foto Damasco / Off White · conjunto com balcão",
    "codigo": "000585",
    "url": "https://www.unnishop.com.br/680-49-coz-dora-conj-cbalcao-dmoff-a68049001-poquema?srsltid=AYCX9vL59K_OPGrEoxe8UhoEtUuHhHhjAXb9oSIJUCTkqenDsRyLjXpW"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "fotos, nome, cores e fabricante",
    "arquivo": "grupo Produtos no WhatsApp (10/12/2026)"
   }
  ],
  "novidade": true,
  "tag": "Novidade"
 },
 {
  "id": "tabua-passar",
  "ref": "NSC-279",
  "name": "Tábua de passar Aço Coelho",
  "fontes": [
   {
    "url": "https://www.pontofrio.com.br/tabua-de-passar-roupa-mariana-branco-ajl-moveis/p/9124356",
    "campo": "imagem ilustrativa Branca",
    "codigo": "000717"
   },
   {
    "url": "https://www.pontofrio.com.br/tabua-de-passar-roupas-havai-cinamomo-off-white-rv-moveis/p/1582289189",
    "campo": "imagem ilustrativa Preta",
    "codigo": "000716"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [],
  "details": [
   "Estrutura de aço dobrável",
   "Pés em X com ponteiras",
   "Cores: branca e preta"
  ],
  "vitrine": true,
  "category": "complementos",
  "variants": [
   {
    "id": "branca",
    "sku": "000717",
    "name": "Branca",
    "color": "#f4f4f2",
    "image": "assets/catalogo/tabua-aco-coelho-branca.jpg",
    "preco": null,
    "estoque": 3,
    "medidas": null,
    "atributos": {
     "acabamento": "Branco"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "TABUA DE PASSAR BRANCA"
   },
   {
    "id": "preta",
    "sku": "000716",
    "name": "Preta",
    "color": "#1d1d1d",
    "image": "assets/catalogo/tabua-aco-coelho-preta.jpg",
    "preco": null,
    "estoque": 2,
    "medidas": null,
    "atributos": {
     "acabamento": "Preto"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "TABUA DE PASSAR PRETA"
   }
  ],
  "fabricante": "Aço Coelho",
  "description": "Tábua de passar roupa dobrável da Aço Coelho, com estrutura de aço e pés em X. Fecha para guardar atrás da porta ou na área de serviço."
 },
 {
  "id": "painel-link",
  "ref": "NSC-257",
  "name": "Painel Link",
  "fontes": [
   {
    "url": "https://www.mobly.com.br/painel-suspenso-link-1-6-ripado-castanho-para-tv-ate-60-hb-moveis-1693848.html",
    "campo": "foto Link",
    "codigo": "000296"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [],
  "details": [
   "Painel para TV"
  ],
  "vitrine": true,
  "category": "sala",
  "variants": [
   {
    "id": "padrao",
    "sku": "000296",
    "name": "Link",
    "color": "#a8754a",
    "image": "assets/catalogo/painel-link-loja.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {},
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "PAINEL LINK"
   }
  ],
  "fabricante": null,
  "description": "Painel para TV Link, com prateleira para aparelhos e decoração."
 },
 {
  "id": "painel-sevilha",
  "ref": "NSC-136",
  "name": "Painel Sevilha para TV",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "49",
    "arquivo": "dados-loja/catalogos/tuboarte-2026-09.pdf"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [],
  "details": [
   "Rack suspenso com portas em palhinha",
   "Acabamento Freijó / Off White",
   "Catálogo: TVs de até 65\""
  ],
  "vitrine": true,
  "category": "sala",
  "variants": [
   {
    "id": "freijo-off-white",
    "sku": "000770",
    "name": "Freijó / Off White",
    "color": "#c08a52",
    "image": "assets/catalogo/painel-sevilha-loja.jpg",
    "preco": null,
    "estoque": 4,
    "medidas": null,
    "atributos": {
     "acabamento": "Freijó / Off White"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "PAINEL SEVILHA PTV ATE 70\""
   }
  ],
  "conflitos": [
   {
    "nota": "Sistema diz TV até 70\"; catálogo Tuboarte diz até 65\".",
    "campo": "tamanho da TV"
   }
  ],
  "fabricante": "Tuboarte",
  "description": "Painel amplo em Freijó com rack suspenso de portas em palhinha. Organiza a sala e valoriza TVs grandes."
 },
 {
  "id": "penteadeira-camarim-glow",
  "ref": "NSC-223",
  "name": "Penteadeira camarim Glow",
  "fontes": [
   {
    "url": "https://www.pontofrio.com.br/penteadeira-camarim-escrivaninha-de-canto-glow-branco/p/1582022158",
    "campo": "foto Branco",
    "codigo": "000756"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [],
  "details": [
   "Estilo camarim com espelho e pontos de luz",
   "Prateleiras laterais",
   "Cor: branco com detalhes amadeirados"
  ],
  "vitrine": true,
  "category": "quarto",
  "variants": [
   {
    "id": "branco",
    "sku": "000756",
    "name": "Branco",
    "color": "#f4f4f2",
    "image": "assets/catalogo/penteadeira-glow-loja.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {
     "acabamento": "Branco"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "PENTEADEIRA CAMARIM GLOW BRANCO"
   }
  ],
  "fabricante": null,
  "description": "Penteadeira estilo camarim da linha Glow, com espelho iluminado, tampo amplo e prateleiras laterais. Um cantinho completo para maquiagem e cuidados pessoais."
 },
 {
  "id": "poltrona-dubai",
  "ref": "NSC-127",
  "tag": "Reclinável",
  "name": "Poltrona do papai Dubai",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "31",
    "arquivo": "dados-loja/catalogos/jw-2026-06.pdf"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/dubai-grafite-2.jpg",
    "tipo": "catalogo",
    "alt": "Poltrona Dubai em veludo grafite reclinada"
   }
  ],
  "details": [
   "Reclinável",
   "Opções em corano ou veludo",
   "Fotos do catálogo nas cores ocre e preta"
  ],
  "vitrine": true,
  "category": "estofados",
  "variants": [
   {
    "id": "corano-preto",
    "sku": "000423",
    "name": "Corano preto",
    "color": "#232120",
    "image": "assets/catalogo/jw-dubai-preto.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {
     "acabamento": "Corano preto"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "POLTRONA DO PAPAI DUBAI - CORANO PRETO"
   },
   {
    "id": "corano-ocre",
    "sku": "000424",
    "name": "Corano ocre",
    "color": "#9a6a3c",
    "image": "assets/catalogo/jw-dubai-ocre.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {
     "acabamento": "Corano ocre"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "POLTRONA DO PAPAI DUBAI - CORANO OCRE"
   },
   {
    "id": "veludo-chocolate",
    "sku": "000721",
    "name": "Veludo chocolate",
    "color": "#5a3b2b",
    "image": "assets/catalogo/jw-dubai-ocre.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "acabamento": "Veludo chocolate"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "POLTRONA DO PAPAI DUBAI - VELUDO CHOCOLATE V07"
   },
   {
    "id": "veludo-grafite",
    "sku": "000722",
    "name": "Veludo grafite",
    "color": "#4a4a4c",
    "image": "assets/catalogo/dubai-grafite-1.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {
     "acabamento": "Veludo grafite"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "POLTRONA DO PAPAI DUBAI - VELUDO GRAFITE V02"
   }
  ],
  "fabricante": "JW Estofados",
  "description": "Poltrona reclinável de encosto alto e braços acolchoados, feita para relaxar. Disponível em corano e em veludo, em tons que combinam com qualquer sala."
 },
 {
  "id": "conjunto-sofas-napoles",
  "ref": "NSC-139",
  "name": "Conjunto de sofás Nápoles 2 e 3 lugares",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "17",
    "arquivo": "dados-loja/catalogos/jw-2026-06.pdf"
   },
   {
    "url": null,
    "campo": "imagem ilustrativa Veludo terracota",
    "codigo": "000723"
   },
   {
    "url": null,
    "campo": "imagem ilustrativa Veludo vermelho",
    "codigo": "000724"
   },
   {
    "url": null,
    "campo": "imagem ilustrativa Veludo castor",
    "codigo": "000533"
   },
   {
    "url": null,
    "campo": "imagem ilustrativa Bouclê marrom",
    "codigo": "000535"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/napoles-vermelho-2.jpg",
    "tipo": "catalogo",
    "alt": "Estofado Nápoles em veludo vermelho, detalhe das almofadas"
   }
  ],
  "details": [
   "Sofás de 2 e 3 lugares",
   "Veludo ou bouclê",
   "Na foto: Nápoles em cinza"
  ],
  "vitrine": true,
  "category": "estofados",
  "variants": [
   {
    "id": "veludo-terracota",
    "sku": "000723",
    "name": "Veludo terracota",
    "color": "#b5563a",
    "image": "assets/catalogo/jw-napoles.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "acabamento": "Veludo terracota"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "CJ NAPOLES 2/3L - VELUDO TERRACOTA T08"
   },
   {
    "id": "veludo-vermelho",
    "sku": "000724",
    "name": "Veludo vermelho",
    "color": "#9c2a2a",
    "image": "assets/catalogo/napoles-vermelho-1.jpg",
    "preco": null,
    "estoque": 2,
    "medidas": null,
    "atributos": {
     "acabamento": "Veludo vermelho"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "CJ NAPOLES 2/3L - VELUDO VERMELHO (T14)"
   },
   {
    "id": "veludo-castor",
    "sku": "000533",
    "name": "Veludo castor",
    "color": "#8a7560",
    "image": "assets/catalogo/jw-napoles.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "acabamento": "Veludo castor"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "ESTOFADO NÁPOLES VELUDO CASTOR"
   },
   {
    "id": "boucle-marrom",
    "sku": "000535",
    "name": "Bouclê marrom",
    "color": "#6b4a33",
    "image": "assets/catalogo/jw-napoles.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "acabamento": "Bouclê marrom"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "ESTOFADO NÁPOLES BOUCLE MARROM"
   }
  ],
  "conflitos": [
   {
    "nota": "Catálogo JW mostra Nápoles em cinza.",
    "campo": "cor"
   }
  ],
  "fabricante": "JW Estofados",
  "description": "Conjunto de sofás Nápoles de 2 e 3 lugares, com assento macio e braços acolchoados. Disponível em veludo e em bouclê."
 },
 {
  "id": "estofado-vital-2x3",
  "ref": "NSC-243",
  "name": "Conjunto de estofados Vital 2 e 3 lugares",
  "fontes": [
   {
    "url": "https://www.pontofrio.com.br/conjunto-de-sofa-2-e-3-lugares-bertioga-veludo-cinza-luizzi/p/1569542536",
    "campo": "imagem ilustrativa Tecido de luxo",
    "codigo": "000267"
   },
   {
    "url": "https://www.pontofrio.com.br/conjunto-sofa-3-e-2-lugares-suede-istambul-flash/p/1566577719",
    "campo": "imagem ilustrativa Veludo marrom",
    "codigo": "000574"
   },
   {
    "url": "https://www.pontofrio.com.br/conjunto-sofa-orquidea-2-e-3-lugares-em-veludo-cabecasa-madeiramadeira-terracota/p/1560072767",
    "campo": "imagem ilustrativa Veludo telha",
    "codigo": "000222"
   },
   {
    "url": "https://www.pontofrio.com.br/conjunto-sofas-2-e-3-lugares-estofados-m-175-veludo-martins-bege/p/1566198365",
    "campo": "imagem ilustrativa Veludo bege",
    "codigo": "000575"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/vital-marrom-loja.jpg",
    "tipo": "catalogo",
    "alt": "Estofado Vital marrom exposto na loja"
   }
  ],
  "details": [
   "Sofás de 2 e 3 lugares"
  ],
  "vitrine": true,
  "category": "estofados",
  "variants": [
   {
    "id": "tecido-luxo",
    "sku": "000267",
    "name": "Tecido de luxo",
    "color": "#8a8d90",
    "image": "assets/catalogo/web-000267.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Tecido de luxo"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "ESTOFADO VITAL 2X 3 LUGARES TEC. DE LUXO"
   },
   {
    "id": "veludo-marrom",
    "sku": "000574",
    "name": "Veludo marrom",
    "color": "#6b4a33",
    "image": "assets/catalogo/vital-marrom.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Veludo marrom"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "ESTOFADO VITAL 2 X 3 LUGARES EM TECIDO VELUDO .COR"
   },
   {
    "id": "veludo-telha",
    "sku": "000222",
    "name": "Veludo telha",
    "color": "#b4532f",
    "image": "assets/catalogo/web-000222.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Veludo telha"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "ESTOFADO VITAL 2 X 3 LUGARES TEC. VELUDO . COR TELHA"
   },
   {
    "id": "veludo-bege",
    "sku": "000575",
    "name": "Veludo bege",
    "color": "#d8c8a8",
    "image": "assets/catalogo/vital-bege.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Veludo bege"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "ESTOFADO VITAL 2X3 LUGARES EM TECIDO VELUDO / COR"
   },
   {
    "id": "veludo-cinza",
    "sku": null,
    "name": "Veludo cinza",
    "color": "#9a9a98",
    "image": "assets/catalogo/vital-cinza.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Veludo cinza"
    },
    "imageTipo": "catalogo",
    "parcelado": null
   },
   {
    "id": "veludo-vinho",
    "sku": null,
    "name": "Veludo vinho",
    "color": "#6e1a2a",
    "image": "assets/catalogo/vital-vinho.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "lugares": "2 + 3",
     "acabamento": "Veludo vinho"
    },
    "imageTipo": "catalogo",
    "parcelado": null
   }
  ],
  "fabricante": null,
  "description": "Conjunto Vital com sofás de 2 e 3 lugares, em tecido de luxo ou veludo nas cores marrom, bege, cinza, vinho e telha. Assentos acolhedores para a sala da família."
 },
 {
  "id": "colchao-montevideu",
  "ref": "NSC-113",
  "name": "Colchão Montevidéu",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "18",
    "arquivo": "dados-loja/catalogos/caza-nobre-2026-06.pdf"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   }
  ],
  "images": [
   {
    "src": "assets/catalogo/colchao-montevideu-azul.jpg",
    "tipo": "catalogo",
    "alt": "Colchão Montevidéu ortopédico com faixa azul, 138 × 188 × 30 cm"
   }
  ],
  "details": [
   "30 cm de altura",
   "Acabamento cinza",
   "Tamanho Casal 138 × 188"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "casal-cinza",
    "sku": "000515",
    "name": "Casal 138 × 188 × 30 · Cinza",
    "color": "#d9d2c5",
    "image": "assets/catalogo/cn-montevideu.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "altura": 30,
     "largura": 138,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Casal",
     "acabamento": "Cinza"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHÃO MONTEVIDEU 30 CM X 1.88M X 1.38M CINZA"
   },
   {
    "id": "solteirao",
    "sku": "000653",
    "name": "Solteirão 88 × 188 × 30",
    "color": "#8a8d90",
    "image": "assets/catalogo/cn-montevideu.jpg",
    "preco": null,
    "estoque": 4,
    "medidas": {
     "altura": 30,
     "largura": 88,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Solteirão"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHÃO MONTEVIDÉU 30CM 1.88X88 SOLTEIRÃO"
   }
  ],
  "fabricante": "Caza Nobre",
  "description": "Colchão casal de 30 cm em acabamento cinza, com tampo acolchoado e laterais reforçadas. Conforto macio na superfície com boa sustentação."
 },
 {
  "id": "painel-eros",
  "ref": "NSC-255",
  "name": "Painel para TV Eros",
  "fontes": [
   {
    "url": "https://www.madeiramadeira.com.br/-595779.html",
    "campo": "foto Nogal Trend",
    "codigo": "000643"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   },
   {
    "campo": "foto conferida",
    "arquivo": "grupo Produtos no WhatsApp (dez/2026)"
   },
   {
    "campo": "fabricante e medidas",
    "url": "https://www.pontofrio.com.br/painel-para-tv-ate-49-polegadas-2-nichos-eros-notavel-moveis-nogal-trend/p/1543075847"
   }
  ],
  "images": [],
  "details": [
   "Acabamento Nogal Trend",
   "2 nichos para receptor e videogame",
   "Para TV de até 49 polegadas",
   "Medidas: 120 cm de largura × 89 cm de altura (referência do fabricante)"
  ],
  "vitrine": true,
  "category": "sala",
  "variants": [
   {
    "id": "nogal-trend",
    "sku": "000643",
    "name": "Nogal Trend",
    "color": "#6d4c35",
    "image": "assets/catalogo/painel-nogal.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "largura": 120,
     "altura": 89,
     "profundidade": 28
    },
    "atributos": {
     "acabamento": "Nogal Trend"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "PAINEL EROS NOGAL TREND/ NOGAL"
   }
  ],
  "fabricante": "Notável Móveis",
  "description": "Painel para TV Eros no acabamento Nogal Trend, com 2 nichos na base para aparelhos. Organiza os fios e valoriza a parede da TV."
 },
 {
  "id": "colchao-lotus",
  "ref": "NSC-117",
  "name": "Colchão Lotus D33",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "42",
    "arquivo": "dados-loja/catalogos/caza-nobre-2026-06.pdf"
   },
   {
    "url": null,
    "campo": "imagem ilustrativa Casal 138 × 188 × 14 · Chumbo",
    "codigo": "000737"
   },
   {
    "url": null,
    "campo": "imagem ilustrativa Solteiro 88 × 188 × 14 · Chumbo",
    "codigo": "000738"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   }
  ],
  "images": [],
  "details": [
   "Espuma densidade D33",
   "Tampo acolchoado",
   "Alturas de 17 e 20 cm"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "solteiro-17",
    "sku": "000495",
    "name": "Solteirão 88 × 188 × 17",
    "color": "#d9d2c5",
    "image": "assets/catalogo/cn-lotus-azul.jpg",
    "preco": null,
    "estoque": 2,
    "medidas": {
     "altura": 17,
     "largura": 88,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Solteiro",
     "densidade": "D33"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHAO LOTUS 17CM X 1,88M X 88CM"
   },
   {
    "id": "casal-17",
    "sku": "000370",
    "name": "Casal 138 × 188 × 17",
    "color": "#d9d2c5",
    "image": "assets/catalogo/cn-lotus-azul.jpg",
    "preco": null,
    "estoque": 4,
    "medidas": {
     "altura": 17,
     "largura": 138,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Casal",
     "densidade": "D33"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHAO LOTUS 17CM X 1,88M X 1,38M CASAL PADRÃO"
   },
   {
    "id": "casal-20",
    "sku": "000371",
    "name": "Casal 138 × 188 × 20",
    "color": "#d9d2c5",
    "image": "assets/catalogo/cn-lotus.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": {
     "altura": 20,
     "largura": 138,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Casal",
     "densidade": "D33"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHAO LOTUS 20CM X 1,88M X 1,38M CASAL PADRÃO"
   },
   {
    "id": "casal-14-chumbo",
    "sku": "000737",
    "name": "Casal 138 × 188 × 14 · Chumbo",
    "color": "#4a4a4c",
    "image": "assets/catalogo/cn-lotus.jpg",
    "preco": null,
    "estoque": 10,
    "medidas": {
     "altura": 14,
     "largura": 138,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Casal",
     "acabamento": "Chumbo"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "COLCHAO LOTUS 14CM X 1,88M X 1,38M CHUMBO"
   },
   {
    "id": "solteiro-14-chumbo",
    "sku": "000738",
    "name": "Solteiro 88 × 188 × 14 · Chumbo",
    "color": "#4a4a4c",
    "image": "assets/catalogo/cn-lotus.jpg",
    "preco": null,
    "estoque": 9,
    "medidas": {
     "altura": 14,
     "largura": 88,
     "profundidade": 188
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Solteiro",
     "acabamento": "Chumbo"
    },
    "imageTipo": "ilustrativa",
    "parcelado": null,
    "descricaoLoja": "COLCHAO LOTUS 14CM X 1,88M X 88CM CHUMBO"
   }
  ],
  "fabricante": "Caza Nobre",
  "description": "Colchão de espuma densidade 33, firme e durável, com tampo acolchoado e laterais em azul-marinho. Disponível em diferentes alturas e tamanhos."
 },
 {
  "id": "colchao-odin",
  "ref": "NSC-101",
  "tag": "Linha premium",
  "name": "Colchão e base Odin",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "3",
    "arquivo": "dados-loja/catalogos/jconfort-colchoes.pdf"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   }
  ],
  "images": [],
  "details": [
   "Colchão com 32 cm de altura",
   "Revestimento em malha",
   "Colchão em Queen e King; base à parte ou no conjunto King"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "conjunto",
    "name": "Conjunto King (colchão + base)",
    "color": "#d9d2c5",
    "image": "assets/catalogo/jc-odin.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "tipo": "Conjunto (colchão + base)",
     "tamanho": "King"
    },
    "imageTipo": "catalogo",
    "parcelado": null
   },
   {
    "id": "queen",
    "sku": "000674",
    "name": "Colchão Queen 158 × 198",
    "color": "#d9d2c5",
    "image": "assets/catalogo/jc-odin.jpg",
    "preco": null,
    "estoque": 0,
    "medidas": {
     "altura": 32,
     "largura": 158,
     "profundidade": 198
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "Queen"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHAO ODIN QUEEN SIZE- 1,58 X 1,98 X 0,32 M"
   },
   {
    "id": "king",
    "sku": "000675",
    "name": "Colchão King 193 × 203",
    "color": "#d9d2c5",
    "image": "assets/catalogo/jc-odin.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "altura": 32,
     "largura": 193,
     "profundidade": 203
    },
    "atributos": {
     "tipo": "Colchão",
     "tamanho": "King"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHAO ODIN KING SIZE- 1,93 X 2,03 X 0,32 M"
   },
   {
    "id": "base-queen",
    "sku": "000676",
    "name": "Base box Queen (bipartida 2 × 79 × 198)",
    "color": "#d9d2c5",
    "image": "assets/catalogo/jc-odin.jpg",
    "preco": null,
    "estoque": 1,
    "medidas": {
     "altura": 30,
     "largura": 79,
     "profundidade": 198
    },
    "atributos": {
     "tipo": "Base box",
     "tamanho": "Queen"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "BASE ODIN QUEEN SIZE - 0,79 X 1,98 X 0,3 M"
   },
   {
    "id": "base-king",
    "sku": "000677",
    "name": "Base box King (bipartida 2 × 96 × 203)",
    "color": "#d9d2c5",
    "image": "assets/catalogo/jc-odin.jpg",
    "preco": null,
    "estoque": 2,
    "medidas": {
     "altura": 30,
     "largura": 96,
     "profundidade": 203
    },
    "atributos": {
     "tipo": "Base box",
     "tamanho": "King"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "BASE ODIN KING SIZE - 0,96 X 2,03 X 0,3 M"
   }
  ],
  "fabricante": "J.Confort",
  "description": "Conjunto de linha superior da J.Confort, com colchão de 32 cm de altura e revestimento em malha. A base box acompanha o mesmo acabamento em tecido com pespontos em losango, para um quarto de presença elegante."
 },
 {
  "id": "colchao-realeza-titanio",
  "ref": "NSC-109",
  "tag": "Molas ensacadas",
  "name": "Colchão Realeza molas ensacadas",
  "fontes": [
   {
    "campo": "fotos e medidas do modelo",
    "pagina": "5",
    "arquivo": "dados-loja/catalogos/titanio-2026.pdf"
   },
   {
    "campo": "códigos e estoque",
    "arquivo": "dados-loja/estoque-relatorio-2026-11-23.tsv"
   }
  ],
  "images": [
   {
    "alt": "Colchão Realeza molas ensacadas — foto oficial do fabricante",
    "src": "assets/catalogo/ti-realeza.jpg",
    "tipo": "catalogo"
   }
  ],
  "details": [
   "Molas ensacadas individualmente",
   "Tampo em malha fria e espuma D28",
   "Colchão com 40 cm de altura"
  ],
  "vitrine": true,
  "category": "colchoes",
  "variants": [
   {
    "id": "conjunto",
    "name": "Conjunto Queen (colchão + base)",
    "color": "#d9d2c5",
    "image": "assets/catalogo/ti-realeza-amb.jpg",
    "preco": null,
    "estoque": null,
    "medidas": null,
    "atributos": {
     "tipo": "Conjunto (colchão + base)",
     "tamanho": "Queen",
     "tecnologia": "Molas ensacadas"
    },
    "imageTipo": "catalogo",
    "parcelado": null
   },
   {
    "id": "198x198",
    "sku": "000701",
    "name": "Colchão 198 × 198 × 40",
    "color": "#d9d2c5",
    "image": "assets/catalogo/ti-realeza-amb.jpg",
    "preco": null,
    "estoque": 2,
    "medidas": null,
    "atributos": {
     "tipo": "Colchão",
     "tecnologia": "Molas ensacadas"
    },
    "imageTipo": "catalogo",
    "parcelado": null,
    "descricaoLoja": "COLCHAO REALEZA MOLAS ENSACADAS 198X198X40 CM QUEEN"
   }
  ],
  "conflitos": [
   {
    "nota": "Sistema da loja descreve \"198x198 Queen\"; Queen padrão é 158 × 198. Confirmar a medida.",
    "campo": "tamanho"
   }
  ],
  "fabricante": "Titanio",
  "description": "O topo da linha Titanio: 40 cm de altura, molas ensacadas individualmente e tampo em malha fria de alta gramatura. As molas trabalham de forma independente, reduzindo a transferência de movimento entre quem divide a cama."
 }
];
