/* ==========================================================================
   Barbearia Rick dos Anjos — conteúdo editável
   Tudo o que muda com frequência (links, preços, horários) fica neste arquivo.
   Fontes: página de agendamento de cada barbeiro (apnt.app), Linktree e
   Instagram da barbearia, consultados em 8 de dezembro de 2026.
   ========================================================================== */

window.RICK = {
  consulta: "8 de dezembro de 2026",

  links: {
    instagram: "https://www.instagram.com/barbeariarickdosanjos/",
    whatsapp: "https://api.whatsapp.com/send?phone=5521992677553",
    mapa: "https://maps.app.goo.gl/8Cn6pGNZ8YVCJXC6A"
  },

  /* Horário informado na página de agendamento. Índice 0 = domingo. null = fechado. */
  horarios: [
    null,
    null,
    ["09:30", "20:00"],
    ["09:30", "20:00"],
    ["09:30", "20:00"],
    ["09:30", "20:00"],
    ["09:20", "19:30"]
  ],

  /* Cada serviço: [nome, preço, duração em minutos, descrição (ou ""), "a partir de"?] */
  barbeiros: [
    {
      id: "ricardo", nome: "Ricardo dos Anjos", curto: "Ricardo", foto: "img/b-ricardo.webp",
      agenda: "https://apnt.app/barbearia_rick_dos_anjos",
      grupos: [
        { titulo: "Corte", itens: [
          ["Corte (diferentes modelos)", "40", 30, "", false],
          ["Corte máquina simples", "25", 15, "Pente único.", false],
          ["Corte infantil (0 a 4 anos)", "60", 40, "Se o atendimento passar do período combinado, pode haver valor adicional.", false]
        ]},
        { titulo: "Barba", itens: [
          ["Barba", "30", 20, "Pezinho do cabelo e sobrancelha opcionais.", false],
          ["Barba-terapia", "80", 45, "Limpeza de pele e massagem facial: mousse de limpeza, esfoliante com toalha quente, máscara preta e hidratante.", false]
        ]},
        { titulo: "Combos", itens: [
          ["Corte + sobrancelha", "45", 30, "", false],
          ["Corte + barba", "60", 30, "", false],
          ["Corte + barba + sobrancelha", "65", 30, "", false]
        ]},
        { titulo: "Cor", itens: [
          ["Coloração preto 1.0", "20", 20, "", true],
          ["Reflexo", "100", 30, "", true],
          ["Nevou", "130", 30, "", true]
        ]},
        { titulo: "Cuidados", itens: [
          ["Limpeza de pele", "30", 30, "Mousse de limpeza, esfoliante com toalha quente, máscara preta e hidratante facial.", false],
          ["Lavagem e hidratação", "30", 30, "", false],
          ["Epilação de orelhas", "20", 15, "", false],
          ["Epilação de orelha e nariz", "30", 20, "", false],
          ["Epilação de nariz", "40", 20, "", false]
        ]}
      ]
    },
    {
      id: "matheus", nome: "Matheus Barboza", curto: "Matheus", foto: "img/b-matheus.webp",
      agenda: "https://apnt.app/matheus_barboza",
      grupos: [
        { titulo: "Corte", itens: [
          ["Corte", "40", 20, "", false],
          ["Corte infantil", "60", 40, "", false]
        ]},
        { titulo: "Barba", itens: [
          ["Barba-terapia", "80", 45, "", false]
        ]},
        { titulo: "Combos", itens: [
          ["Corte + barba", "60", 35, "", false]
        ]},
        { titulo: "Cor", itens: [
          ["Pigmentação", "20", 15, "", false],
          ["Luzes", "100", 20, "", false],
          ["Platinado (nevou)", "130", 60, "", false]
        ]},
        { titulo: "Cuidados", itens: [
          ["Limpeza de pele", "30", 15, "", false],
          ["Lavagem e hidratação", "30", 15, "", false],
          ["Epilação de nariz ou orelha", "25", 15, "", false],
          ["Epilação de orelha + nariz", "40", 30, "", false]
        ]}
      ]
    },
    {
      id: "kevin", nome: "Kevin Ribeiro", curto: "Kevin", foto: "img/b-kevin.webp",
      agenda: "https://apnt.app/kevin_ribeiro",
      grupos: [
        { titulo: "Corte", itens: [
          ["Corte (diferentes modelos)", "40", 30, "", false],
          ["Corte tesoura", "40", 30, "", false],
          ["Corte infantil (1 a 4 anos)", "60", 30, "", false],
          ["Pezinho ou acabamento", "15", 10, "", false]
        ]},
        { titulo: "Barba", itens: [
          ["Barba", "30", 15, "", false]
        ]},
        { titulo: "Combos", itens: [
          ["Corte + sobrancelha", "45", 30, "", false],
          ["Corte + barba", "60", 30, "", false],
          ["Corte + barba + sobrancelha", "65", 30, "", false],
          ["Corte máquina + barba + pigmentação", "80", 40, "", false]
        ]},
        { titulo: "Cor", itens: [
          ["Coloração preto 1.0", "20", 10, "", true],
          ["Reflexo", "100", 30, "", true],
          ["Nevou", "130", 30, "", true]
        ]},
        { titulo: "Cuidados", itens: [
          ["Lavagem e hidratação", "30", 10, "", false]
        ]}
      ]
    },
    {
      id: "juan", nome: "Juan Corrêa", curto: "Juan", foto: "img/b-juan.webp",
      agenda: "https://apnt.app/juan_corra",
      grupos: [
        { titulo: "Corte", itens: [
          ["Corte máquina (disfarçado)", "40", 30, "", false],
          ["Corte máquina e tesoura, navalhada ou tesoura", "40", 30, "", false],
          ["Corte máquina simples", "25", 25, "Pente único.", false],
          ["Corte infantil (0 a 4 anos)", "60", 40, "", false],
          ["Pezinho (acabamento)", "15", 10, "", false]
        ]},
        { titulo: "Barba", itens: [
          ["Barba", "25", 20, "Pezinho opcional.", false]
        ]},
        { titulo: "Combos", itens: [
          ["Corte + barba", "60", 40, "", false]
        ]},
        { titulo: "Cor", itens: [
          ["Coloração preto 1.0", "25", 20, "", true],
          ["Reflexo", "100", 15, "", true],
          ["Nevou", "100", 15, "", true]
        ]}
      ]
    }
  ]
};
