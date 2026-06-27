"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { lerSessao } from "@/lib/auth";

const schema = z.object({
  titulo: z.string().min(3, "Dê um título à consulta."),
  pergunta: z.string().min(5, "Descreva a dúvida."),
  tema: z.string().optional(),
  criticidade: z.string().optional(),
  obrigacaoId: z.string().optional(),
});

const CRITICIDADES = ["BAIXA", "MEDIA", "ALTA", "CRITICA"];

export async function criarConsulta(formData: FormData) {
  const sessao = await lerSessao();
  if (!sessao) throw new Error("Sessão expirada.");

  const dados = schema.parse({
    titulo: formData.get("titulo"),
    pergunta: formData.get("pergunta"),
    tema: formData.get("tema") || undefined,
    criticidade: formData.get("criticidade") || undefined,
    obrigacaoId: formData.get("obrigacaoId") || undefined,
  });

  const criticidade = CRITICIDADES.includes(dados.criticidade ?? "")
    ? dados.criticidade
    : "MEDIA";

  const unidade = sessao.organizacaoId
    ? await prisma.unidade.findFirst({
        where: { organizacaoId: sessao.organizacaoId },
        select: { id: true },
      })
    : null;

  await prisma.consulta.create({
    data: {
      titulo: dados.titulo,
      pergunta: dados.pergunta,
      tema: dados.tema,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      criticidade: criticidade as any,
      autorId: sessao.sub,
      organizacaoId: sessao.organizacaoId,
      unidadeId: unidade?.id ?? null,
      obrigacaoId: dados.obrigacaoId || null,
    },
  });

  revalidatePath("/consultas");
  revalidatePath("/juridico");
  redirect("/consultas");
}
