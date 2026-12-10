import {
  Document,
  Page,
  Text,
  View,
  Image,
  Svg,
  Path,
  StyleSheet,
  renderToBuffer,
} from "@react-pdf/renderer";
import QRCode from "qrcode";
import { attestations } from "@/data/exemples";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const s = StyleSheet.create({
  page: { padding: 24, backgroundColor: "#ffffff" },
  cadre: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#0B6B57",
    paddingVertical: 34,
    paddingHorizontal: 54,
    alignItems: "center",
  },
  ligneLogo: { flexDirection: "row", alignItems: "center" },
  logo: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: "#0B6B57",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  marque: { fontFamily: "Helvetica-Bold", fontSize: 17, color: "#101828" },
  titre: { fontFamily: "Times-Bold", fontSize: 36, color: "#0B3D33", marginTop: 22 },
  petit: { fontFamily: "Helvetica", fontSize: 12, color: "#475467", marginTop: 14 },
  nom: { fontFamily: "Times-Bold", fontSize: 30, color: "#101828", marginTop: 10 },
  corps: {
    fontFamily: "Helvetica",
    fontSize: 12.5,
    color: "#344054",
    marginTop: 14,
    lineHeight: 1.55,
    textAlign: "center",
    maxWidth: 520,
  },
  gras: { fontFamily: "Helvetica-Bold" },
  bas: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    width: "100%",
  },
  signature: { width: 220 },
  signatureNom: { fontFamily: "Times-Italic", fontSize: 20, color: "#0B3D33" },
  trait: { borderTopWidth: 1, borderTopColor: "#98A2B3", marginTop: 4, paddingTop: 4 },
  role: { fontFamily: "Helvetica-Bold", fontSize: 10 },
  date: { fontFamily: "Helvetica", fontSize: 9, color: "#475467", marginTop: 2 },
  sceau: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#F5A524",
    alignItems: "center",
    justifyContent: "center",
  },
  sceauTexte: { fontFamily: "Helvetica-Bold", fontSize: 8.5, color: "#3B2200", textAlign: "center" },
  droite: { flexDirection: "row", alignItems: "flex-end" },
  numero: { fontFamily: "Helvetica", fontSize: 8.5, color: "#475467", textAlign: "right", marginRight: 8 },
  qr: { width: 72, height: 72 },
});

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;
  const a = attestations.find((x) => x.code === code);
  if (!a) return new Response("Attestation introuvable", { status: 404 });

  const qr = await QRCode.toDataURL(`${SITE}/verifier/${a.code}`, {
    margin: 1,
    width: 300,
  });
  const mention = a.mention.replace("Mention ", "");

  const pdf = await renderToBuffer(
    <Document title={`Attestation ${a.code}`} author="Diplomo">
      <Page size="A4" orientation="landscape" style={s.page}>
        <View style={s.cadre}>
          <View style={s.ligneLogo}>
            <View style={s.logo}>
              <Svg width={12} height={12} viewBox="0 0 24 24">
                <Path d="M7 4v16l13-8z" fill="#ffffff" />
              </Svg>
            </View>
            <Text style={s.marque}>Diplomo</Text>
          </View>

          <Text style={s.titre}>Attestation de réussite</Text>
          <Text style={s.petit}>Cette attestation est décernée à</Text>
          <Text style={s.nom}>{a.nom}</Text>

          <Text style={s.corps}>
            pour avoir suivi avec succès la formation{" "}
            <Text style={s.gras}>« {a.titre} »</Text> ({a.lecons}) et réussi
            l’examen oral avec la mention{" "}
            <Text style={s.gras}>
              {mention} ({a.note})
            </Text>
            .
          </Text>

          <View style={{ flexGrow: 1 }} />

          <View style={s.bas}>
            <View style={s.signature}>
              <Text style={s.signatureNom}>{a.formateur}</Text>
              <View style={s.trait}>
                <Text style={s.role}>{a.formateur}, formateur</Text>
                <Text style={s.date}>Examen passé le {a.dateLongue}</Text>
              </View>
            </View>

            <View style={s.sceau}>
              <Text style={s.sceauTexte}>CERTIFIÉ</Text>
              <Text style={s.sceauTexte}>DIPLOMO</Text>
            </View>

            <View style={s.droite}>
              <View>
                <Text style={s.numero}>N° {a.code}</Text>
                <Text style={s.numero}>Vérifier : diplomo.africa/verifier</Text>
              </View>
              <Image src={qr} style={s.qr} />
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );

  return new Response(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="Attestation-${a.code}.pdf"`,
    },
  });
}