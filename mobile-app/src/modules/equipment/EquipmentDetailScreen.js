import React, { useState } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  SafeAreaView, Dimensions, Alert, Modal, TextInput, Pressable
} from 'react-native';
import { COLORS, SIZES } from '../../core/theme';
import {
  ArrowLeft, Star, MapPin, ShieldCheck, Heart, Share2,
  Construction, Truck, Calendar, Clock, ChevronRight,
  CheckCircle, User, Info, MessageCircle
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

// ─── Seletor de Datas Simplificado ────────────────────────────────────────────
function DateSelector({ label, value, onChange }) {
  const OPTIONS = ['Hoje', 'Amanhã', 'Em 2 dias', 'Em 3 dias', 'Próxima semana'];
  const [open, setOpen] = useState(false);
  return (
    <View style={{ flex: 1 }}>
      <Text style={ds.label}>{label}</Text>
      <TouchableOpacity style={ds.btn} onPress={() => setOpen(!open)}>
        <Calendar color={COLORS.primary} size={14} />
        <Text style={ds.value}>{value || 'Selecionar'}</Text>
      </TouchableOpacity>
      {open && (
        <View style={ds.dropdown}>
          {OPTIONS.map(o => (
            <TouchableOpacity key={o} style={ds.opt} onPress={() => { onChange(o); setOpen(false); }}>
              <Text style={[ds.optText, value === o && { color: COLORS.primary, fontWeight: 'bold' }]}>{o}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}
const ds = StyleSheet.create({
  label: { color: COLORS.textSecondary, fontSize: 11, marginBottom: 6 },
  btn: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  value: { color: '#FFF', fontSize: 13, marginLeft: 7 },
  dropdown: { backgroundColor: '#1e1e40', borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', marginTop: 4, overflow: 'hidden', zIndex: 99 },
  opt: { paddingHorizontal: 14, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  optText: { color: '#FFF', fontSize: 14 },
});

// ─── Tela Principal ────────────────────────────────────────────────────────────
export default function EquipmentDetailScreen({ navigation, route }) {
  // Aceita dados tanto via `equipment` (passado direto da SearchScreen) quanto via `equipmentId` (API)
  const { equipment: equipProp, equipmentId } = route.params || {};

  const equipment = equipProp || {
    id: equipmentId || '0',
    name: 'Equipamento',
    category: 'Ferramentas',
    city: 'São Paulo, SP',
    dist: 0,
    rating: 5.0,
    reviews: 0,
    priceDay: 0,
    priceWeek: 0,
    brand: '',
    specs: {},
    desc: '',
    status: 'disponivel',
  };

  const [favorito, setFavorito] = useState(false);
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [comTransporte, setComTransporte] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const diasEstimados = 3; // Simplificado; numa versão real calcula-se a diferença de datas
  const valorLocacao = equipment.priceDay * diasEstimados;
  const valorTransporte = comTransporte ? 80 : 0;
  const taxaPlataforma = Math.round(valorLocacao * 0.1);
  const valorTotal = valorLocacao + valorTransporte + taxaPlataforma;

  const podeReservar = equipment.status === 'disponivel' && dataInicio && dataFim;

  const confirmarReserva = async () => {
    setLoading(true);
    // Aqui seria: POST /pedidos { equipamento_id, data_inicio, data_fim, transporte: comTransporte }
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setShowConfirm(false);
    Alert.alert(
      'Pedido enviado! 🎉',
      'Sua solicitação foi enviada ao locador e está aguardando aprovação. Você será notificado em breve.',
      [{ text: 'Ver Minhas Atividades', onPress: () => navigation.navigate('Activities') }]
    );
  };

  return (
    <SafeAreaView style={sty.container}>

      {/* ── Imagem Hero ── */}
      <View style={sty.hero}>
        <View style={sty.heroPlaceholder}>
          <Construction color={COLORS.primary} size={80} />
        </View>
        <TouchableOpacity style={sty.backBtn} onPress={() => navigation.goBack()}>
          <ArrowLeft color="#FFF" size={24} />
        </TouchableOpacity>
        <View style={sty.heroActions}>
          <TouchableOpacity style={sty.heroActionBtn} onPress={() => setFavorito(!favorito)}>
            <Heart color={favorito ? '#FF4444' : '#FFF'} fill={favorito ? '#FF4444' : 'none'} size={20} />
          </TouchableOpacity>
          <TouchableOpacity style={sty.heroActionBtn}>
            <Share2 color="#FFF" size={20} />
          </TouchableOpacity>
        </View>
        {/* Badge de status sobre a imagem */}
        <View style={[sty.heroBadge, { backgroundColor: equipment.status === 'disponivel' ? '#4CAF50' : '#FF9800' }]}>
          <Text style={sty.heroBadgeText}>{equipment.status === 'disponivel' ? '● Disponível' : '● Reservado'}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={sty.scroll} showsVerticalScrollIndicator={false}>

        {/* ── Cabeçalho ── */}
        <View style={sty.section}>
          <Text style={sty.category}>{equipment.category}</Text>
          <Text style={sty.title}>{equipment.name}</Text>
          {equipment.brand ? <Text style={sty.brand}>Marca: {equipment.brand}</Text> : null}

          <View style={sty.metaRow}>
            <View style={sty.metaItem}>
              <Star color="#FFC107" fill="#FFC107" size={14} />
              <Text style={sty.metaText}>{equipment.rating} ({equipment.reviews} avaliações)</Text>
            </View>
            <View style={sty.metaItem}>
              <MapPin color={COLORS.primary} size={14} />
              <Text style={sty.metaText}>{equipment.city} • {equipment.dist} km</Text>
            </View>
          </View>
        </View>

        <View style={sty.divider} />

        {/* ── Preços ── */}
        <View style={[sty.section, { flexDirection: 'row' }]}>
          <View style={sty.priceBox}>
            <Text style={sty.priceLbl}>Por dia</Text>
            <Text style={sty.priceVal}>R$ {equipment.priceDay}</Text>
          </View>
          <View style={[sty.priceBox, { marginLeft: 12 }]}>
            <Text style={sty.priceLbl}>Por semana</Text>
            <Text style={sty.priceVal}>R$ {equipment.priceWeek}</Text>
          </View>
        </View>

        <View style={sty.divider} />

        {/* ── Descrição ── */}
        <View style={sty.section}>
          <Text style={sty.sectionTitle}>Descrição</Text>
          <Text style={sty.desc}>{equipment.desc || 'Sem descrição disponível.'}</Text>
        </View>

        <View style={sty.divider} />

        {/* ── Localização ── */}
        <View style={sty.section}>
          <Text style={sty.sectionTitle}>Localização</Text>
          <View style={sty.mapPlaceholder}>
             <View style={sty.mapInner}>
                <MapPin color={COLORS.primary} size={40} />
                <View style={sty.mapPulse} />
             </View>
             <View style={sty.mapInfoBox}>
                <Text style={sty.mapInfoTitle}>{equipment.city}</Text>
                <Text style={sty.mapInfoSub}>Aproximadamente {equipment.dist} km de você</Text>
             </View>
          </View>
          <Text style={sty.mapHint}>Endereço exato será revelado após aprovação da reserva.</Text>
        </View>

        {/* ── Ficha Técnica ── */}
        {equipment.specs && Object.keys(equipment.specs).length > 0 && (
          <>
            <View style={sty.divider} />
            <View style={sty.section}>
              <Text style={sty.sectionTitle}>Ficha Técnica</Text>
              <View style={sty.specsGrid}>
                {Object.entries(equipment.specs).map(([k, v]) => (
                  <View key={k} style={sty.specItem}>
                    <Text style={sty.specKey}>{k.charAt(0).toUpperCase() + k.slice(1)}</Text>
                    <Text style={sty.specVal}>{v}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}

        <View style={sty.divider} />

        {/* ── Formulário de Reserva ── */}
        <View style={sty.section}>
          <Text style={sty.sectionTitle}>Selecionar Período</Text>
          <View style={sty.dateRow}>
            <DateSelector label="Data de início" value={dataInicio} onChange={setDataInicio} />
            <View style={{ width: 12 }} />
            <DateSelector label="Data de devolução" value={dataFim} onChange={setDataFim} />
          </View>

          {/* Opções de Logística Refinadas */}
          <Text style={sty.sectionTitle}>Logística de Entrega</Text>
          <View style={sty.logisticsGrid}>
            <TouchableOpacity 
              style={[sty.logOption, !comTransporte && sty.logOptionActive]} 
              onPress={() => setComTransporte(false)}
            >
              <User color={!comTransporte ? COLORS.primary : COLORS.textSecondary} size={20} />
              <Text style={sty.logTitle}>Retirada Própria</Text>
              <Text style={sty.logPrice}>Grátis</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[sty.logOption, comTransporte && sty.logOptionActive]} 
              onPress={() => setComTransporte(true)}
            >
              <Truck color={comTransporte ? COLORS.primary : COLORS.textSecondary} size={20} />
              <Text style={sty.logTitle}>Pool Logístico</Text>
              <Text style={sty.logPrice}>+ R$ 45,00</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={sty.divider} />

        {/* ── Método de Pagamento ── */}
        <View style={sty.section}>
          <Text style={sty.sectionTitle}>Forma de Pagamento</Text>
          <View style={sty.paymentRow}>
            <TouchableOpacity style={sty.payBtn}>
              <Text style={sty.payBtnText}>💳 Cartão</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[sty.payBtn, sty.payBtnActive]}>
              <Text style={[sty.payBtnText, { color: '#FFF' }]}>💠 PIX</Text>
            </TouchableOpacity>
            <TouchableOpacity style={sty.payBtn}>
              <Text style={sty.payBtnText}>📄 Boleto</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={sty.divider} />

        {/* ── Resumo do Pedido ── */}
        {(dataInicio && dataFim) && (
          <View style={sty.section}>
            <Text style={sty.sectionTitle}>Resumo do Pedido</Text>
            <View style={sty.summary}>
              <View style={sty.summaryRow}>
                <Text style={sty.summaryKey}>Locação ({diasEstimados} dias)</Text>
                <Text style={sty.summaryVal}>R$ {valorLocacao.toFixed(2)}</Text>
              </View>
              {comTransporte && (
                <View style={sty.summaryRow}>
                  <Text style={sty.summaryKey}>Transporte (Pool)</Text>
                  <Text style={sty.summaryVal}>R$ 45.00</Text>
                </View>
              )}
              <View style={sty.summaryRow}>
                <Text style={sty.summaryKey}>Taxa de Serviço</Text>
                <Text style={sty.summaryVal}>R$ {taxaPlataforma.toFixed(2)}</Text>
              </View>
              <View style={[sty.summaryRow, sty.summaryTotal]}>
                <Text style={sty.summaryTotalKey}>Total</Text>
                <Text style={sty.summaryTotalVal}>R$ {(valorTotal - (comTransporte ? 35 : 0)).toFixed(2)}</Text>
              </View>
            </View>
            <View style={sty.infoBox}>
              <Info color={COLORS.primary} size={14} />
              <Text style={sty.infoText}>O valor será bloqueado (escrow) e só liberado após o check-in.</Text>
            </View>
          </View>
        )}

        {/* ── Selos de Confiança ── */}
        <View style={sty.trustRow}>
          <View style={sty.trustItem}><ShieldCheck color={COLORS.primary} size={18} /><Text style={sty.trustText}>Check-in digital</Text></View>
          <View style={sty.trustItem}><User color={COLORS.primary} size={18} /><Text style={sty.trustText}>Locador verificado</Text></View>
          <View style={sty.trustItem}><MessageCircle color={COLORS.primary} size={18} /><Text style={sty.trustText}>Chat incluso</Text></View>
        </View>

      </ScrollView>

      {/* ── Footer CTA ── */}
      <View style={sty.footer}>
        <View>
          <Text style={sty.footerLbl}>A partir de</Text>
          <Text style={sty.footerPrice}>R$ {equipment.priceDay}<Text style={{ fontSize: 13, color: COLORS.textSecondary }}>/dia</Text></Text>
        </View>
        <TouchableOpacity
          style={[sty.reserveBtn, !podeReservar && { opacity: 0.45 }]}
          onPress={() => podeReservar && setShowConfirm(true)}
          disabled={!podeReservar}
        >
          <Text style={sty.reserveBtnText}>
            {equipment.status !== 'disponivel' ? 'Indisponível' : !dataInicio || !dataFim ? 'Selecione as datas' : 'Reservar Agora'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* ── Modal de Confirmação ── */}
      <Modal visible={showConfirm} animationType="slide" transparent>
        <Pressable style={sty.overlay} onPress={() => !loading && setShowConfirm(false)} />
        <View style={sty.confirmSheet}>
          <View style={sty.sheetHandle} />
          <Text style={sty.confirmTitle}>Confirmar Reserva?</Text>
          <Text style={sty.confirmSub}>Sua solicitação entrará com status <Text style={{ color: '#FFC107', fontWeight: 'bold' }}>Aguardando Aprovação</Text> do locador.</Text>

          <View style={sty.confirmDetails}>
            <Text style={sty.confirmItem}>🗓 {dataInicio} → {dataFim}</Text>
            <Text style={sty.confirmItem}>📦 {equipment.name}</Text>
            {comTransporte && <Text style={sty.confirmItem}>🚛 Transporte incluído</Text>}
            <Text style={[sty.confirmItem, { color: COLORS.primary, fontWeight: 'bold', marginTop: 6 }]}>Total estimado: R$ {valorTotal.toFixed(2)}</Text>
          </View>

          <TouchableOpacity style={[sty.confirmBtn, loading && { opacity: 0.7 }]} onPress={confirmarReserva} disabled={loading}>
            <Text style={sty.confirmBtnText}>{loading ? 'Enviando pedido...' : 'Confirmar e Solicitar'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={sty.cancelBtn} onPress={() => setShowConfirm(false)}>
            <Text style={sty.cancelBtnText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const sty = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  // Hero
  hero: { height: 280, backgroundColor: COLORS.card, position: 'relative' },
  heroPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  backBtn: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 20 },
  heroActions: { position: 'absolute', top: 50, right: 20, flexDirection: 'row' },
  heroActionBtn: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 20, marginLeft: 10 },
  heroBadge: { position: 'absolute', bottom: 16, left: 16, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5 },
  heroBadgeText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },

  // Content
  scroll: { paddingBottom: 110 },
  section: { paddingHorizontal: 20, paddingVertical: 16 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.07)', marginHorizontal: 20 },
  sectionTitle: { color: '#FFF', fontSize: 17, fontWeight: 'bold', marginBottom: 12 },

  // Header info
  category: { color: COLORS.primary, fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  title: { color: '#FFF', fontSize: 22, fontWeight: 'bold', lineHeight: 28, marginBottom: 5 },
  brand: { color: COLORS.textSecondary, fontSize: 13, marginBottom: 12 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap' },
  metaItem: { flexDirection: 'row', alignItems: 'center', marginRight: 18, marginTop: 6 },
  metaText: { color: COLORS.textSecondary, fontSize: 13, marginLeft: 5 },

  // Preços
  priceBox: { flex: 1, backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 14 },
  priceLbl: { color: COLORS.textSecondary, fontSize: 11, marginBottom: 4 },
  priceVal: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },

  // Descrição
  // Localização / Mapa
  mapPlaceholder: { height: 180, backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: SIZES.radius, overflow: 'hidden', justifyContent: 'flex-end', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  mapInner: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0B0B2E' },
  mapPulse: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,107,0,0.05)', borderWidth: 1, borderColor: 'rgba(255,107,0,0.1)' },
  mapInfoBox: { backgroundColor: 'rgba(0,0,0,0.7)', padding: 12, margin: 10, borderRadius: 10, borderLeftWidth: 3, borderLeftColor: COLORS.primary },
  mapInfoTitle: { color: '#FFF', fontSize: 13, fontWeight: 'bold' },
  mapInfoSub: { color: COLORS.textSecondary, fontSize: 11, marginTop: 2 },
  mapHint: { color: COLORS.textSecondary, fontSize: 11, fontStyle: 'italic', marginTop: 10, textAlign: 'center' },

  desc: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 22 },

  // Specs
  specsGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  specItem: { width: '48%', backgroundColor: COLORS.card, borderRadius: 10, padding: 12, marginBottom: 10, marginRight: '2%' },
  specKey: { color: COLORS.textSecondary, fontSize: 11, textTransform: 'capitalize', marginBottom: 4 },
  specVal: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },

  // Datas
  dateRow: { flexDirection: 'row', marginBottom: 16 },

  // Transporte
  transportToggle: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.08)' },
  transportActive: { borderColor: COLORS.primary },
  transportIconWrap: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.06)', alignItems: 'center', justifyContent: 'center' },
  transportLabel: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  transportDesc: { color: COLORS.textSecondary, fontSize: 12, marginTop: 2 },
  checkCircle: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  checkCircleActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },

  // Resumo
  summary: { backgroundColor: COLORS.card, borderRadius: SIZES.radius, padding: 16, marginBottom: 10 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryKey: { color: COLORS.textSecondary, fontSize: 14 },
  summaryVal: { color: '#FFF', fontSize: 14 },
  summaryTotal: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.08)', paddingTop: 10, marginBottom: 0 },
  summaryTotalKey: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  summaryTotalVal: { color: COLORS.primary, fontSize: 18, fontWeight: 'bold' },
  infoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,107,0,0.08)', borderRadius: 8, padding: 10 },
  infoText: { color: COLORS.textSecondary, fontSize: 12, marginLeft: 8, flex: 1 },

  // Trust
  trustRow: { flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20, paddingVertical: 16 },
  trustItem: { alignItems: 'center' },
  trustText: { color: COLORS.textSecondary, fontSize: 11, marginTop: 5, textAlign: 'center' },

  // Footer
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 16, backgroundColor: COLORS.card, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)' },
  footerLbl: { color: COLORS.textSecondary, fontSize: 11 },
  footerPrice: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  reserveBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 28, paddingVertical: 14, borderRadius: SIZES.radius },
  reserveBtnText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },

  // Confirm Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)' },
  confirmSheet: { backgroundColor: COLORS.card, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  sheetHandle: { width: 40, height: 4, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 2, alignSelf: 'center', marginBottom: 20 },
  confirmTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', marginBottom: 6 },
  confirmSub: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 20, marginBottom: 16 },
  confirmDetails: { backgroundColor: COLORS.background, borderRadius: SIZES.radius, padding: 16, marginBottom: 20 },
  confirmItem: { color: COLORS.textSecondary, fontSize: 14, lineHeight: 24 },
  confirmBtn: { backgroundColor: COLORS.primary, height: 56, borderRadius: SIZES.radius, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  confirmBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  cancelBtn: { alignItems: 'center' },
  cancelBtnText: { color: COLORS.textSecondary, fontSize: 14 },

  logisticsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  logOption: { width: '48%', backgroundColor: COLORS.card, padding: 16, borderRadius: 12, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.08)', alignItems: 'center' },
  logOptionActive: { borderColor: COLORS.primary, backgroundColor: 'rgba(255,107,0,0.05)' },
  logTitle: { color: '#FFF', fontSize: 13, fontWeight: 'bold', marginTop: 10 },
  logPrice: { color: COLORS.textSecondary, fontSize: 11, marginTop: 4 },

  paymentRow: { flexDirection: 'row', justifyContent: 'space-between' },
  payBtn: { flex: 1, backgroundColor: COLORS.card, paddingVertical: 12, borderRadius: 10, alignItems: 'center', marginHorizontal: 4, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  payBtnActive: { borderColor: COLORS.primary, backgroundColor: 'rgba(255,107,0,0.1)' },
  payBtnText: { color: COLORS.textSecondary, fontSize: 12, fontWeight: 'bold' },
});
