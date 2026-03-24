export const CATEGORIES_HIERARCHY: Record<string, any> = {
  'CONSTRUÇÃO CIVIL': {
    subcategories: {
      'Concretagem': ['Betoneira 120L', 'Betoneira 150L', 'Betoneira 400L', 'Vibrador de concreto', 'Régua vibratória', 'Misturador de argamassa', 'Bomba de concreto', 'Projetor de argamassa'],
      'Compactação de Solo': ['Compactador sapo', 'Placa vibratória', 'Rolo compactador', 'Compactador manual'],
      'Corte e Demolição': ['Martelete perfurador', 'Martelete rompedor', 'Martelo demolidor', 'Rompedor pneumático', 'Cortadora de piso'],
      'Estrutura de Obra': ['Andaime tubular', 'Andaime fachadeiro', 'Escora metálica', 'Forma metálica', 'Elevador de obra', 'Escada extensiva', 'Escada articulada'],
      'Apoio de Obra': ['Banheiro químico', 'Caixa de entulho (caçamba)', 'Container de obra', 'Container escritório', 'Container almoxarifado']
    }
  },
  'FERRAMENTAS ELÉTRICAS': {
    subcategories: {
      'Perfuração': ['Furadeira elétrica', 'Furadeira de impacto', 'Parafusadeira'],
      'Corte': ['Serra circular', 'Serra mármore', 'Serra sabre', 'Serra tico-tico', 'Cortador de piso elétrico'],
      'Acabamento': ['Esmerilhadeira', 'Lixadeira', 'Politriz'],
      'Pintura': ['Pistola de pintura', 'Máquina airless'],
      'Impacto': ['Martelete perfurador', 'Martelete rompedor']
    }
  },
  'JARDINAGEM E LIMPEZA': {
    subcategories: {
      'Corte de Vegetação': ['Motosserra elétrica', 'Roçadeira', 'Cortador de grama'],
      'Manutenção de Jardim': ['Pulverizador agrícola'],
      'Limpeza de Área': ['Soprador de folhas', 'Aspirador de folhas']
    }
  },
  'ENERGIA E AR': {
    subcategories: {
      'Geradores': ['Gerador 3 kVA', 'Gerador 5 kVA', 'Gerador 10 kVA', 'Gerador 30 kVA'],
      'Ar Comprimido': ['Compressor de ar'],
      'Energia Provisória': ['Quadro elétrico de obra', 'Extensão industrial'],
      'Iluminação': ['Torre de iluminação']
    }
  },
  'TRANSPORTE E MOVIMENTAÇÃO': {
    subcategories: {
      'Elevação de Carga': ['Guincho de coluna', 'Guincho de obra', 'Talha elétrica', 'Talha manual'],
      'Movimentação': ['Empilhadeira', 'Paleteira manual', 'Paleteira elétrica', 'Mini guindaste'],
      'Transporte Manual': ['Carrinho de mão', 'Carrinho plataforma']
    }
  },
  'METALÚRGICA E SOLDA': {
    subcategories: {
      'Soldagem': ['Máquina de solda MIG', 'Máquina de solda TIG', 'Máquina de solda elétrica', 'Inversora de solda'],
      'Corte de Metal': ['Corte plasma', 'Oxicorte'],
      'Usinagem e Fabricação': ['Dobradeira de chapa', 'Guilhotina de chapa', 'Furadeira de bancada', 'Serra fita para metal', 'Prensa hidráulica']
    }
  },
  'TELECOMUNICAÇÕES': {
    subcategories: {
      'Fibra Óptica': ['Máquina de fusão de fibra', 'OTDR (medidor de fibra óptica)', 'Power meter óptico', 'Identificador de fibra'],
      'Rede de Dados': ['Certificador de rede', 'Testador de rede'],
      'RF e Antenas': ['Medidor de potência RF', 'Antena temporária'],
      'Infraestrutura Telecom': ['Torre móvel telecom', 'Gerador portátil para telecom']
    }
  },
  'EQUIPAMENTOS HOSPITALARES': {
    subcategories: {
      'Monitoramento': ['Monitor cardíaco'],
      'Suporte Respiratório': ['Ventilador pulmonar', 'Concentrador de oxigênio'],
      'Procedimentos': ['Bomba de infusão', 'Desfibrilador', 'Aspirador cirúrgico'],
      'Mobilidade Hospitalar': ['Cama hospitalar', 'Maca hospitalar']
    }
  },
  'EQUIPAMENTOS INDUSTRIAIS': {
    subcategories: {
      'Ar e Pressão': ['Compressor industrial'],
      'Geradores': ['Gerador industrial'],
      'Bombas': ['Bomba hidráulica industrial', 'Bomba submersa industrial'],
      'Limpeza Industrial': ['Lavadora industrial', 'Aspirador industrial pesado'],
      'Mistura e Produção': ['Misturador industrial'],
      'Armazenamento': ['Tanque combustível móvel'],
      'Iluminação': ['Torre de iluminação industrial']
    }
  },
  'LABORATÓRIO E PESQUISA': {
    subcategories: {
      'Análise': ['pHmetro', 'Condutivímetro', 'Espectrofotômetro', 'Cromatógrafo'],
      'Preparação': ['Agitador magnético', 'Banho-maria de laboratório', 'Estufa de laboratório', 'Incubadora de laboratório'],
      'Esterilização': ['Autoclave de laboratório', 'Capela de exaustão química', 'Destilador de água'],
      'Armazenamento Científico': ['Refrigerador científico', 'Freezer laboratório -20°C', 'Freezer laboratório -80°C'],
      'Equipamentos de Observação': ['Microscópio óptico', 'Microscópio digital'],
      'Separação': ['Centrífuga de laboratório', 'Sistema de filtragem a vácuo'],
      'Medição': ['Balança analítica', 'Balança de precisão']
    }
  },
  'ELETRÔNICA': {
    subcategories: {
      'Medição': ['Multímetro digital', 'Osciloscópio', 'Medidor LCR', 'Termômetro infravermelho industrial'],
      'Testes': ['Gerador de sinais', 'Analisador lógico', 'Analisador de espectro', 'Testador de componentes eletrônicos'],
      'Soldagem Eletrônica': ['Estação de solda eletrônica', 'Estação retrabalho BGA', 'Sugador de solda elétrico'],
      'Programação': ['Programador de microcontrolador'],
      'Bancada Eletrônica': ['Fonte de alimentação regulável', 'Lupa eletrônica de bancada', 'Microscópio para eletrônica']
    }
  },
  'MEDIÇÃO E TOPOGRAFIA': {
    subcategories: {
      'Topografia': ['Estação total', 'Nível óptico'],
      'Medição Digital': ['Nível a laser', 'Trena a laser'],
      'Perfuração de Solo': ['Perfuratriz de solo', 'Perfuratriz de concreto']
    }
  }
};

export const CATEGORIES = Object.keys(CATEGORIES_HIERARCHY);

export const getSubcategories = (category: string) => {
  return CATEGORIES_HIERARCHY[category]?.subcategories ? Object.keys(CATEGORIES_HIERARCHY[category].subcategories) : [];
};

export const getEquipmentTypes = (category: string, subcategory: string) => {
  return CATEGORIES_HIERARCHY[category]?.subcategories[subcategory] || [];
};
