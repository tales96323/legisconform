import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Semeando LegisConform…");
  const senhaHash = await bcrypt.hash("senha123", 12);

  // Organização cliente de exemplo
  const org = await prisma.organizacao.upsert({
    where: { cnpj: "12.345.678/0001-90" },
    update: {},
    create: {
      razaoSocial: "Indústria ABC Ltda.",
      cnpj: "12.345.678/0001-90",
      segmento: "Indústria",
      porte: "GRANDE",
      unidades: {
        create: [
          {
            nome: "Fábrica Guarulhos",
            uf: "SP",
            municipio: "Guarulhos",
            cnaePrincipal: "2829-1/99",
          },
        ],
      },
    },
  });

  // Usuários — um por papel (login por tipo de conta)
  const usuarios: {
    nome: string;
    email: string;
    papel:
      | "ADMIN"
      | "JURIDICO"
      | "ANALISTA"
      | "GESTOR"
      | "AUDITOR"
      | "CLIENTE";
    organizacaoId: string | null;
  }[] = [
    { nome: "Admin Sistema", email: "admin@legisconform.com.br", papel: "ADMIN", organizacaoId: null },
    { nome: "Dra. Helena Jurídico", email: "juridico@legisconform.com.br", papel: "JURIDICO", organizacaoId: null },
    { nome: "Ana Analista", email: "analista@abc.com.br", papel: "ANALISTA", organizacaoId: org.id },
    { nome: "Gustavo Gestor", email: "gestor@abc.com.br", papel: "GESTOR", organizacaoId: org.id },
    { nome: "Auro Auditor", email: "auditor@abc.com.br", papel: "AUDITOR", organizacaoId: org.id },
    { nome: "Carlos Cliente", email: "cliente@abc.com.br", papel: "CLIENTE", organizacaoId: org.id },
  ];

  for (const u of usuarios) {
    await prisma.usuario.upsert({
      where: { email: u.email },
      update: { papel: u.papel, organizacaoId: u.organizacaoId },
      create: { ...u, senhaHash },
    });
  }

  // Legislação de referência (exemplos do próprio DRS)
  const conama = await prisma.legislacao.upsert({
    where: { urnLexml: "urn:lex:br:federal:resolucao:2011-05-13;430" },
    update: {},
    create: {
      tipoNormativo: "Resolução CONAMA",
      numero: "430/2011",
      ementa:
        "Dispõe sobre as condições e padrões de lançamento de efluentes.",
      esfera: "FEDERAL",
      orgaoEmissor: "CONAMA",
      urnLexml: "urn:lex:br:federal:resolucao:2011-05-13;430",
      urlOficial: "https://www.lexml.gov.br/",
      dataPublicacao: new Date("2011-05-16"),
      status: "VIGENTE",
      temas: ["Meio Ambiente", "Efluentes"],
      palavrasChave: ["efluente", "lançamento", "corpo receptor"],
    },
  });

  await prisma.legislacao.upsert({
    where: { urnLexml: "urn:lex:br:federal:lei:2018-08-14;13709" },
    update: {},
    create: {
      tipoNormativo: "Lei",
      numero: "13.709/2018",
      ementa: "Lei Geral de Proteção de Dados Pessoais (LGPD).",
      esfera: "FEDERAL",
      orgaoEmissor: "Congresso Nacional",
      urnLexml: "urn:lex:br:federal:lei:2018-08-14;13709",
      dataPublicacao: new Date("2018-08-15"),
      status: "VIGENTE",
      temas: ["LGPD", "Dados Pessoais"],
      palavrasChave: ["dados pessoais", "privacidade", "titular"],
    },
  });

  const juridico = await prisma.usuario.findUnique({
    where: { email: "juridico@legisconform.com.br" },
  });

  // Uma obrigação publicada (entendimento do que cumprir)
  const obrig = await prisma.obrigacao.create({
    data: {
      legislacaoId: conama.id,
      artigoDispositivo: "Art. 16",
      textoLegal:
        "Os efluentes de qualquer fonte poluidora somente poderão ser lançados diretamente nos corpos receptores após o devido tratamento e desde que obedeçam às condições, padrões e exigências dispostos nesta Resolução.",
      traducaoAcessivel:
        "Sua empresa precisa tratar todos os líquidos residuais (esgoto, efluentes industriais) ANTES de descartá-los em rios, lagos ou redes de coleta. Os parâmetros do efluente tratado devem estar dentro dos limites da Resolução.",
      roteiroImplementacao:
        "1. Identificar todos os pontos de geração de efluentes\n2. Contratar laboratório acreditado\n3. Realizar análise dos parâmetros\n4. Comparar com os limites da Resolução\n5. Em caso de não conformidade, elaborar projeto de adequação da ETE",
      evidenciasRecomendadas: [
        "Laudo de análise de efluentes (laboratório acreditado)",
        "Licença de operação da ETE",
        "Programa de automonitoramento de efluentes",
      ],
      periodicidade: "CONTINUA",
      criticidade: "ALTA",
      temas: ["Meio Ambiente", "Efluentes"],
      publicada: true,
      curadorId: juridico?.id,
    },
  });

  // Uma consulta de exemplo (cliente -> jurídico)
  const cliente = await prisma.usuario.findUnique({
    where: { email: "cliente@abc.com.br" },
  });
  if (cliente) {
    await prisma.consulta.create({
      data: {
        titulo: "Com que frequência preciso analisar o efluente?",
        pergunta:
          "Nossa ETE está operando, mas não sei se a análise precisa ser mensal ou trimestral. O que a CONAMA 430 exige no nosso caso?",
        tema: "Meio Ambiente",
        criticidade: "ALTA",
        status: "ABERTA",
        autorId: cliente.id,
        organizacaoId: org.id,
        obrigacaoId: obrig.id,
      },
    });
  }

  // Uma atualização normativa de exemplo (monitoramento)
  await prisma.atualizacao.create({
    data: {
      fonte: "DOU",
      tipo: "INFORMATIVA",
      titulo: "Exemplo de atualização captada pelo monitoramento",
      resumo:
        "Esta é uma atualização de demonstração. Rode o coletor (npm run cron:legislacao) para captar dados reais das fontes oficiais.",
      dataPublicacao: new Date(),
      curada: false,
    },
  });

  console.log("✅ Seed concluído.");
  console.log("   Logins (senha: senha123):");
  usuarios.forEach((u) => console.log(`   - ${u.papel.padEnd(9)} ${u.email}`));
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
