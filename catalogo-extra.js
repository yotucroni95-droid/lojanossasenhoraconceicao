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
 }
];
