"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { lerSessao } from "@/lib/auth";

async function exigirJuridico() {
  const sessao = await lerSessao();
  if (!sessao || (sessao.papel !== "JURIDICO" && sessao.papel !== "ADMIN")) {
    throw new Error("Sem permissão.");
  }
  return sessao;
}

// ---------------------------------------------------------------------------
// Responder uma consulta do cliente/analista
// ---------------------------------------------------------------------------
const respostaSchema = z.object({
  consultaId: z.string().min(1),
  conteudo: z.string().min(2, "Escreva a resposta."),
  interna: z.coerce.boolean().optional(),
  encerrar: z.coerce.boolean().optional(),
});

export async function responderConsulta(formData: FormData) {
  const sessao = await exigirJuridico();
  const dados = respostaSchema.parse({
    consultaId: formData.get("consultaId"),
    conteudo: formData.get("conteudo"),
    interna: formData.get("interna") === "on",
    encerrar: formData.get("encerrar") === "on",
  });

  await prisma.resposta.create({
    data: {
      consultaId: dados.consultaId,
      autorId: sessao.sub,
      conteudo: dados.conteudo,
      interna: dados.interna ?? false,
    },
  });

  await prisma.consulta.update({
    where: { id: dados.consultaId },
    data: {
      consultorId: sessao.sub,
      status: dados.encerrar ? "ENCERRADA" : "RESPONDIDA",
    },
  });

  revalidatePath(`/juridico/consultas/${dados.consultaId}`);
  revalidatePath("/juridico");
}

export async function assumirConsulta(formData: FormData) {
  const sessao = await exigirJuridico();
  const consultaId = String(formData.get("consultaId"));
  await prisma.consulta.update({
    where: { id: consultaId },
    data: { consultorId: sessao.sub, status: "EM_ANALISE" },
  });
  revalidatePath(`/juridico/consultas/${consultaId}`);
  revalidatePath("/juridico");
}

// ---------------------------------------------------------------------------
// Criar / publicar obrigação (entendimento do que deve ser cumprido)
// ---------------------------------------------------------------------------
const obrigacaoSchema = z.object({
  legislacaoId: z.string().min(1, "Selecione a norma."),
  artigoDispositivo: z.string().optional(),
  textoLegal: z.string().min(2, "Informe o texto legal."),
  traducaoAcessivel: z.string().min(2, "Escreva a tradução acessível."),
  roteiroImplementacao: z.string().optional(),
  evidenciasRecomendadas: z.string().optional(),
  periodicidade: z.string().optional(),
  criticidade: z.string().optional(),
  publicada: z.coerce.boolean().optional(),
});

const PERIODICIDADES = [
  "CONTINUA",
  "UNICA",
  "DIARIA",
  "MENSAL",
  "TRIMESTRAL",
  "SEMESTRAL",
  "ANUAL",
];
const CRITICIDADES = ["BAIXA", "MEDIA", "ALTA", "CRITICA"];

export async function criarObrigacao(formData: FormData) {
  const sessao = await exigirJuridico();
  const dados = obrigacaoSchema.parse({
    legislacaoId: formData.get("legislacaoId"),
    artigoDispositivo: formData.get("artigoDispositivo") || undefined,
    textoLegal: formData.get("textoLegal"),
    traducaoAcessivel: formData.get("traducaoAcessivel"),
    roteiroImplementacao: formData.get("roteiroImplementacao") || undefined,
    evidenciasRecomendadas: formData.get("evidenciasRecomendadas") || undefined,
    periodicidade: formData.get("periodicidade") || undefined,
    criticidade: formData.get("criticidade") || undefined,
    publicada: formData.get("publicada") === "on",
  });

  const periodicidade = PERIODICIDADES.includes(dados.periodicidade ?? "")
    ? dados.periodicidade
    : "CONTINUA";
  const criticidade = CRITICIDADES.includes(dados.criticidade ?? "")
    ? dados.criticidade
    : "MEDIA";

  const evidencias = (dados.evidenciasRecomendadas ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  await prisma.obrigacao.create({
    data: {
      legislacaoId: dados.legislacaoId,
      artigoDispositivo: dados.artigoDispositivo,
      textoLegal: dados.textoLegal,
      traducaoAcessivel: dados.traducaoAcessivel,
      roteiroImplementacao: dados.roteiroImplementacao,
      evidenciasRecomendadas: evidencias,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      periodicidade: periodicidade as any,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      criticidade: criticidade as any,
      publicada: dados.publicada ?? false,
      curadorId: sessao.sub,
    },
  });

  revalidatePath("/juridico/obrigacoes");
}

export async function alternarPublicacao(formData: FormData) {
  await exigirJuridico();
  const id = String(formData.get("id"));
  const atual = await prisma.obrigacao.findUnique({ where: { id } });
  if (!atual) return;
  await prisma.obrigacao.update({
    where: { id },
    data: { publicada: !atual.publicada },
  });
  revalidatePath("/juridico/obrigacoes");
}
