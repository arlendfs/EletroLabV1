import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { 
  Cable, 
  Shield, 
  MapPin, 
  CheckSquare, 
  Palette,
  FileText,
} from 'lucide-react-native';

import Colors from '@/constants/colors';

type TabType = 'bitolas' | 'disjuntores' | 'tensoes' | 'cores' | 'simbolos' | 'checklist';

interface WireData {
  bitola: string;
  corrente: string;
  aplicacao: string;
}

interface BreakerData {
  corrente: string;
  potencia127V: string;
  potencia220V: string;
}

interface TensionData {
  regiao: string;
  tensao: string;
}

interface ColorData {
  cor: string;
  funcao: string;
}

interface SymbolData {
  simbolo: string;
  nome: string;
}

const WIRE_TABLE: WireData[] = [
  { bitola: '1.5mm²', corrente: 'até 10A', aplicacao: 'Iluminação' },
  { bitola: '2.5mm²', corrente: 'até 16A', aplicacao: 'Tomadas gerais' },
  { bitola: '4.0mm²', corrente: 'até 25A', aplicacao: 'Tomadas especiais' },
  { bitola: '6.0mm²', corrente: 'até 32A', aplicacao: 'Chuveiro pequeno' },
  { bitola: '10.0mm²', corrente: 'até 50A', aplicacao: 'Chuveiro médio' },
  { bitola: '16.0mm²', corrente: 'até 70A', aplicacao: 'Cargas pesadas' },
];

const BREAKER_TABLE: BreakerData[] = [
  { corrente: '10A', potencia127V: 'até 1270W', potencia220V: 'até 2200W' },
  { corrente: '15A', potencia127V: 'até 1905W', potencia220V: 'até 3300W' },
  { corrente: '20A', potencia127V: 'até 2540W', potencia220V: 'até 4400W' },
  { corrente: '25A', potencia127V: 'até 3175W', potencia220V: 'até 5500W' },
  { corrente: '30A', potencia127V: 'até 3810W', potencia220V: 'até 6600W' },
  { corrente: '40A', potencia127V: 'até 5080W', potencia220V: 'até 8800W' },
];

const TENSION_TABLE: TensionData[] = [
  { regiao: 'São Paulo (capital)', tensao: '127V' },
  { regiao: 'Rio de Janeiro', tensao: '127V / 220V' },
  { regiao: 'Brasília', tensao: '220V' },
  { regiao: 'Belo Horizonte', tensao: '127V' },
  { regiao: 'Porto Alegre', tensao: '220V' },
  { regiao: 'Recife', tensao: '220V' },
  { regiao: 'Salvador', tensao: '220V' },
  { regiao: 'Fortaleza', tensao: '220V' },
];

const COLOR_TABLE: ColorData[] = [
  { cor: 'Azul claro', funcao: 'Neutro - Retorno da corrente' },
  { cor: 'Verde ou Verde/Amarelo', funcao: 'Terra - Proteção' },
  { cor: 'Vermelho', funcao: 'Fase - Energizado' },
  { cor: 'Preto', funcao: 'Fase - Energizado' },
  { cor: 'Marrom', funcao: 'Fase - Energizado' },
];

const SYMBOL_TABLE: SymbolData[] = [
  { simbolo: '⚡', nome: 'Ponto de luz no teto' },
  { simbolo: '💡', nome: 'Luminária' },
  { simbolo: '🔌', nome: 'Tomada' },
  { simbolo: 'S', nome: 'Interruptor simples' },
  { simbolo: 'S2', nome: 'Interruptor duplo' },
  { simbolo: 'S3', nome: 'Interruptor three-way' },
  { simbolo: '📦', nome: 'Quadro de distribuição' },
  { simbolo: '⚠️', nome: 'Disjuntor' },
];

const SAFETY_CHECKLIST = [
  'Desligue o disjuntor geral antes de iniciar',
  'Use luvas e óculos de proteção',
  'Verifique ausência de tensão com multímetro',
  'Sinalize que está trabalhando (aviso/cadeado)',
  'Nunca trabalhe sozinho em instalações de alta tensão',
  'Use ferramentas com cabo isolado',
  'Trabalhe em ambiente seco e bem iluminado',
  'Mantenha uma mão no bolso ao medir tensões altas',
  'Teste o multímetro antes e depois do uso',
  'Confira as cores dos fios antes de conectar',
];

export default function GuiaScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('bitolas');
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleCheckItem = (index: number) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedItems(newChecked);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'bitolas':
        return (
          <View style={styles.tableContainer}>
            <Text style={styles.tableTitle}>Tabela de Bitolas e Correntes</Text>
            <View style={styles.table}>
              <View style={styles.tableHeader}>
                <Text style={[styles.tableHeaderText, { flex: 1 }]}>Bitola</Text>
                <Text style={[styles.tableHeaderText, { flex: 1 }]}>Corrente</Text>
                <Text style={[styles.tableHeaderText, { flex: 1.5 }]}>Aplicação</Text>
              </View>
              {WIRE_TABLE.map((row, index) => (
                <View
                  key={index}
                  style={[styles.tableRow, index % 2 === 0 && styles.tableRowEven]}
                >
                  <Text style={[styles.tableCell, { flex: 1 }]}>{row.bitola}</Text>
                  <Text style={[styles.tableCell, { flex: 1 }]}>{row.corrente}</Text>
                  <Text style={[styles.tableCell, { flex: 1.5 }]}>{row.aplicacao}</Text>
                </View>
              ))}
            </View>
          </View>
        );

      case 'disjuntores':
        return (
          <View style={styles.tableContainer}>
            <Text style={styles.tableTitle}>Tabela de Disjuntores</Text>
            <View style={styles.table}>
              <View style={styles.tableHeader}>
                <Text style={[styles.tableHeaderText, { flex: 1 }]}>Corrente</Text>
                <Text style={[styles.tableHeaderText, { flex: 1.2 }]}>127V</Text>
                <Text style={[styles.tableHeaderText, { flex: 1.2 }]}>220V</Text>
              </View>
              {BREAKER_TABLE.map((row, index) => (
                <View
                  key={index}
                  style={[styles.tableRow, index % 2 === 0 && styles.tableRowEven]}
                >
                  <Text style={[styles.tableCell, { flex: 1 }]}>{row.corrente}</Text>
                  <Text style={[styles.tableCell, { flex: 1.2 }]}>{row.potencia127V}</Text>
                  <Text style={[styles.tableCell, { flex: 1.2 }]}>{row.potencia220V}</Text>
                </View>
              ))}
            </View>
          </View>
        );

      case 'tensoes':
        return (
          <View style={styles.tableContainer}>
            <Text style={styles.tableTitle}>Tensões por Região</Text>
            <View style={styles.table}>
              <View style={styles.tableHeader}>
                <Text style={[styles.tableHeaderText, { flex: 2 }]}>Região</Text>
                <Text style={[styles.tableHeaderText, { flex: 1 }]}>Tensão</Text>
              </View>
              {TENSION_TABLE.map((row, index) => (
                <View
                  key={index}
                  style={[styles.tableRow, index % 2 === 0 && styles.tableRowEven]}
                >
                  <Text style={[styles.tableCell, { flex: 2 }]}>{row.regiao}</Text>
                  <Text style={[styles.tableCell, { flex: 1, fontWeight: '600' as const }]}>
                    {row.tensao}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        );

      case 'cores':
        return (
          <View style={styles.listContainer}>
            <Text style={styles.tableTitle}>Padronização de Cores (NBR 5410)</Text>
            {COLOR_TABLE.map((item, index) => (
              <View key={index} style={styles.colorCard}>
                <View style={styles.colorIndicator}>
                  <Text style={styles.colorName}>{item.cor}</Text>
                </View>
                <Text style={styles.colorFunction}>{item.funcao}</Text>
              </View>
            ))}
          </View>
        );

      case 'simbolos':
        return (
          <View style={styles.listContainer}>
            <Text style={styles.tableTitle}>Símbolos Elétricos Comuns</Text>
            {SYMBOL_TABLE.map((item, index) => (
              <View key={index} style={styles.symbolCard}>
                <Text style={styles.symbolIcon}>{item.simbolo}</Text>
                <Text style={styles.symbolName}>{item.nome}</Text>
              </View>
            ))}
          </View>
        );

      case 'checklist':
        return (
          <View style={styles.checklistContainer}>
            <Text style={styles.tableTitle}>Checklist de Segurança</Text>
            <Text style={styles.checklistSubtitle}>
              Marque cada item antes de iniciar o trabalho
            </Text>
            {SAFETY_CHECKLIST.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.checklistItem}
                onPress={() => toggleCheckItem(index)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    checkedItems.has(index) && styles.checkboxChecked,
                  ]}
                >
                  {checkedItems.has(index) && (
                    <CheckSquare size={20} color={Colors.success} strokeWidth={3} />
                  )}
                </View>
                <Text
                  style={[
                    styles.checklistText,
                    checkedItems.has(index) && styles.checklistTextChecked,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        );
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsScroll}
        contentContainerStyle={styles.tabsContainer}
      >
        <TouchableOpacity
          style={[styles.tab, activeTab === 'bitolas' && styles.tabActive]}
          onPress={() => setActiveTab('bitolas')}
        >
          <Cable size={18} color={activeTab === 'bitolas' ? '#FFFFFF' : Colors.warning} />
          <Text style={[styles.tabText, activeTab === 'bitolas' && styles.tabTextActive]}>
            Bitolas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'disjuntores' && styles.tabActive]}
          onPress={() => setActiveTab('disjuntores')}
        >
          <Shield size={18} color={activeTab === 'disjuntores' ? '#FFFFFF' : Colors.warning} />
          <Text style={[styles.tabText, activeTab === 'disjuntores' && styles.tabTextActive]}>
            Disjuntores
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'tensoes' && styles.tabActive]}
          onPress={() => setActiveTab('tensoes')}
        >
          <MapPin size={18} color={activeTab === 'tensoes' ? '#FFFFFF' : Colors.warning} />
          <Text style={[styles.tabText, activeTab === 'tensoes' && styles.tabTextActive]}>
            Tensões
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'cores' && styles.tabActive]}
          onPress={() => setActiveTab('cores')}
        >
          <Palette size={18} color={activeTab === 'cores' ? '#FFFFFF' : Colors.warning} />
          <Text style={[styles.tabText, activeTab === 'cores' && styles.tabTextActive]}>
            Cores
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'simbolos' && styles.tabActive]}
          onPress={() => setActiveTab('simbolos')}
        >
          <FileText size={18} color={activeTab === 'simbolos' ? '#FFFFFF' : Colors.warning} />
          <Text style={[styles.tabText, activeTab === 'simbolos' && styles.tabTextActive]}>
            Símbolos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'checklist' && styles.tabActive]}
          onPress={() => setActiveTab('checklist')}
        >
          <CheckSquare size={18} color={activeTab === 'checklist' ? '#FFFFFF' : Colors.warning} />
          <Text style={[styles.tabText, activeTab === 'checklist' && styles.tabTextActive]}>
            Checklist
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentInner}>
        {renderContent()}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  tabsScroll: {
    maxHeight: 65,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  tabsContainer: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 8,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
    borderWidth: 2,
    borderColor: Colors.warning,
  },
  tabActive: {
    backgroundColor: Colors.warning,
    borderColor: Colors.warning,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.warning,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  contentInner: {
    padding: 20,
    paddingBottom: 40,
  },
  tableContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  tableTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 16,
  },
  table: {
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: Colors.warning + '20',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  tableHeaderText: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: Colors.light.text,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  },
  tableRowEven: {
    backgroundColor: Colors.light.background,
  },
  tableCell: {
    fontSize: 13,
    color: Colors.light.text,
  },
  listContainer: {
    gap: 12,
  },
  colorCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  colorIndicator: {
    marginBottom: 8,
  },
  colorName: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.light.text,
  },
  colorFunction: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
  symbolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    gap: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  symbolIcon: {
    fontSize: 32,
    width: 40,
    textAlign: 'center',
  },
  symbolName: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.text,
  },
  checklistContainer: {
    gap: 12,
  },
  checklistSubtitle: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: -8,
    marginBottom: 8,
  },
  checklistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.light.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    borderColor: Colors.success,
    backgroundColor: Colors.success + '10',
  },
  checklistText: {
    flex: 1,
    fontSize: 15,
    color: Colors.light.text,
    lineHeight: 20,
  },
  checklistTextChecked: {
    color: Colors.light.textSecondary,
    textDecorationLine: 'line-through',
  },
});
