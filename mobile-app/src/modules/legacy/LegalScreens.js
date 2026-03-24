import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { ArrowLeft, ChevronDown } from 'lucide-react-native';

// Componente de criação de telas jurídicas reutilizável
function LegalSection({ title, children }) {
  return (
    <View style={sty.section}>
      <Text style={sty.sectionTitle}>{title}</Text>
      <Text style={sty.sectionText}>{children}</Text>
    </View>
  );
}

export function TermsScreen({ navigation }) {
  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Termos de Uso</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={sty.scroll}>
        <Text style={sty.updated}>Última atualização: 01/03/2026</Text>

        <LegalSection title="1. Cadastro na Plataforma">
          Ao se cadastrar na LocaBuild, o usuário declara ter idade mínima de 18 anos e aceita fornecer informações verdadeiras. A LocaBuild reserva-se o direito de suspender contas com dados falsos ou suspeitos.
        </LegalSection>
        <LegalSection title="2. Regras para Locadores">
          O locador é responsável pela veracidade das informações dos equipamentos cadastrados, pelo estado de conservação e pela entrega conforme o combinado. A LocaBuild atua exclusivamente como intermediadora digital e não se responsabiliza pelo estado dos equipamentos.
        </LegalSection>
        <LegalSection title="3. Regras para Locatários">
          O locatário compromete-se a utilizar os equipamentos de forma adequada, devolvê-los no prazo acordado e nas mesmas condições de recebimento. Danos causados são de responsabilidade do locatário.
        </LegalSection>
        <LegalSection title="4. Pagamentos e Comissões">
          A LocaBuild cobra uma comissão sobre as transações realizadas pela plataforma. Os valores são transparentes e exibidos antes da confirmação de cada locação.
        </LegalSection>
        <LegalSection title="5. Cancelamentos e Penalidades">
          Cancelamentos realizados com menos de 24 horas de antecedência podem estar sujeitos a multa conforme a política de cada locador. Detalhes são exibidos no momento da reserva.
        </LegalSection>
        <LegalSection title="6. Segurança e Responsabilidade">
          A LocaBuild emprega práticas de segurança para proteger os dados dos usuários. No entanto, a plataforma não se responsabiliza por acordos realizados fora da plataforma.
        </LegalSection>
        <LegalSection title="7. Disposições Gerais">
          Estes termos podem ser atualizados periodicamente. O uso contínuo da plataforma após alterações implica na aceitação dos novos termos.
        </LegalSection>

        <View style={sty.footerInfo}>
          <Text style={sty.footerTitle}>LOCABUILD TECNOLOGIA LTDA</Text>
          <Text style={sty.footerText}>CNPJ: 65.796.097/0001-36</Text>
        </View>

        <TouchableOpacity style={sty.closeBtn} onPress={() => navigation.goBack()}>
          <Text style={sty.closeBtnText}>Fechar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export function PrivacyScreen({ navigation }) {
  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Política de Privacidade</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={sty.scroll}>
        <Text style={sty.updated}>Última atualização: 01/03/2026</Text>
        <View style={sty.legalDisclaimer}>
          <Text style={sty.disclaimerText}>
            ⚖️ A LocaBuild é uma plataforma digital de intermediação e não realiza locação direta. Não nos responsabilizamos pela execução da locação, estado dos equipamentos ou serviços entre as partes.
          </Text>
        </View>

        <LegalSection title="1. Informações Coletadas">
          Coletamos dados de identificação (nome, CPF, e-mail, telefone), dados de localização para exibição de equipamentos próximos e dados de uso da plataforma para melhorar a experiência.
        </LegalSection>
        <LegalSection title="2. Uso dos Dados">
          Seus dados são utilizados para autenticação, exibição de anúncios relevantes, comunicação sobre transações e cumprimento de obrigações legais. Não vendemos seus dados a terceiros.
        </LegalSection>
        <LegalSection title="3. Compartilhamento">
          Dados são compartilhados somente com parceiros essenciais à operação (gateways de pagamento, serviços de armazenamento), sempre sob contrato de confidencialidade.
        </LegalSection>
        <LegalSection title="4. Segurança das Informações">
          Utilizamos criptografia, tokenização de dados financeiros e controles de acesso para proteger suas informações.
        </LegalSection>
        <LegalSection title="5. Avaliações e Feedback">
          Avaliações deixadas na plataforma usam dados mínimos e são exibidas de forma anônima ou com nome de exibição, conforme preferência do usuário.
        </LegalSection>

        <View style={sty.footerInfo}>
          <Text style={sty.footerTitle}>LOCABUILD TECNOLOGIA LTDA</Text>
          <Text style={sty.footerText}>CNPJ: 65.796.097/0001-36</Text>
        </View>

        <TouchableOpacity style={sty.closeBtn} onPress={() => navigation.goBack()}>
          <Text style={sty.closeBtnText}>Fechar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

export function PlatformRulesScreen({ navigation }) {
  return (
    <SafeAreaView style={sty.container}>
      <View style={sty.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><ArrowLeft color="#FFF" size={26} /></TouchableOpacity>
        <Text style={sty.headerTitle}>Regras da Plataforma</Text>
        <View style={{ width: 26 }} />
      </View>
      <ScrollView contentContainerStyle={sty.scroll}>
        <View style={sty.legalDisclaimer}>
          <Text style={sty.disclaimerText}>
            ⚖️ A LocaBuild atua exclusivamente como intermediadora digital entre usuários e não realiza locação direta de equipamentos ou prestação de serviços.
          </Text>
        </View>

        <LegalSection title="1. Check-in Obrigatório">
          Toda retirada de equipamento deve ser confirmada via check-in no aplicativo, com registro fotográfico do estado do item. Este registro serve como evidência para ambas as partes.
        </LegalSection>
        <LegalSection title="2. Devolução Pontual">
          A devolução deve ocorrer na data e horário combinados. Atrasos podem gerar cobrança adicional pró-rata. A responsabilidade por atrasos é do locatário.
        </LegalSection>
        <LegalSection title="3. Uso Adequado">
          O equipamento deve ser usado conforme sua finalidade. Uso indevido ou em condições inapropriadas de segurança é proibido e responsabilidade exclusiva do locatário.
        </LegalSection>
        <LegalSection title="4. Danos e Avarias">
          Avarias durante a locação são de responsabilidade do locatário. O locador deve registrar o estado do equipamento antes e após a locação. Disputas são mediadas pela LocaBuild.
        </LegalSection>
        <LegalSection title="5. Avaliações e Feedback">
          Após cada locação, locador e locatário podem avaliar a experiência. Avaliações falsas ou abusivas são removidas. A reputação é um ativo essencial na plataforma.
        </LegalSection>

        <TouchableOpacity style={sty.closeBtn} onPress={() => navigation.goBack()}>
          <Text style={sty.closeBtnText}>Fechar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  headerTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold' },
  scroll: { padding: 20, paddingBottom: 40 },
  updated: { color: COLORS.textSecondary, fontSize: 12, marginBottom: 16, textAlign: 'center' },
  legalDisclaimer: { backgroundColor: 'rgba(255,107,0,0.1)', borderRadius: SIZES.radius, padding: 14, marginBottom: 20, borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  disclaimerText: { color: '#FFF', fontSize: 13, lineHeight: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { color: '#FFF', fontSize: 15, fontWeight: 'bold', marginBottom: 8 },
  sectionText: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22 },
  closeBtn: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, alignItems: 'center', marginTop: 10 },
  closeBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  footerInfo: { marginTop: 40, marginBottom: 20, alignItems: 'center', opacity: 0.6 },
  footerTitle: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  footerText: { color: COLORS.textSecondary, fontSize: 11, marginTop: 4 },
});
