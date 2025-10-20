import React, { useState, useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Search, BookOpen } from 'lucide-react-native';

import Colors from '@/constants/colors';

interface DictionaryEntry {
  term: string;
  definition: string;
  category: string;
}

const DICTIONARY: DictionaryEntry[] = [
  { term: 'Ampere (A)', definition: 'Unidade de medida da corrente elétrica. Representa a quantidade de carga que passa por um ponto em um segundo.', category: 'Unidades' },
  { term: 'Bitola', definition: 'Espessura do fio condutor, medida em mm². Quanto maior a bitola, maior a corrente suportada.', category: 'Componentes' },
  { term: 'Circuito', definition: 'Caminho fechado por onde a corrente elétrica circula, do polo positivo ao negativo.', category: 'Conceitos' },
  { term: 'Corrente Alternada (AC)', definition: 'Corrente que inverte o sentido periodicamente. Utilizada em redes elétricas residenciais.', category: 'Conceitos' },
  { term: 'Corrente Contínua (DC)', definition: 'Corrente que flui sempre no mesmo sentido. Utilizada em pilhas e baterias.', category: 'Conceitos' },
  { term: 'Curto-circuito', definition: 'Conexão direta entre fase e neutro com resistência muito baixa, causando corrente excessiva.', category: 'Problemas' },
  { term: 'Disjuntor', definition: 'Dispositivo de proteção que interrompe o circuito em caso de sobrecarga ou curto-circuito.', category: 'Componentes' },
  { term: 'DR (Diferencial Residual)', definition: 'Dispositivo que detecta fuga de corrente e desliga o circuito para evitar choque elétrico.', category: 'Componentes' },
  { term: 'Eletroduto', definition: 'Tubo por onde passam os fios elétricos, protegendo-os de danos mecânicos.', category: 'Componentes' },
  { term: 'Fase', definition: 'Condutor energizado que fornece corrente ao circuito. Normalmente vermelho, preto ou marrom.', category: 'Componentes' },
  { term: 'Fator de Potência', definition: 'Relação entre potência ativa e aparente. Indica eficiência do uso da energia.', category: 'Conceitos' },
  { term: 'Fusível', definition: 'Dispositivo de proteção descartável que se rompe em caso de corrente excessiva.', category: 'Componentes' },
  { term: 'Hertz (Hz)', definition: 'Unidade de frequência. No Brasil, a rede elétrica opera em 60Hz.', category: 'Unidades' },
  { term: 'Kilowatt-hora (kWh)', definition: 'Unidade de energia elétrica consumida. 1 kWh = consumo de 1000W durante 1 hora.', category: 'Unidades' },
  { term: 'Lei de Ohm', definition: 'V = R × I. Relaciona tensão, resistência e corrente em um circuito.', category: 'Conceitos' },
  { term: 'Multímetro', definition: 'Instrumento que mede tensão, corrente, resistência e continuidade.', category: 'Ferramentas' },
  { term: 'Neutro', definition: 'Condutor de retorno da corrente. Normalmente azul claro, com tensão próxima a zero.', category: 'Componentes' },
  { term: 'Ohm (Ω)', definition: 'Unidade de medida da resistência elétrica. Indica oposição à passagem de corrente.', category: 'Unidades' },
  { term: 'Potência (W)', definition: 'Taxa de consumo ou fornecimento de energia. Medida em Watts (W).', category: 'Conceitos' },
  { term: 'Quadro de Distribuição', definition: 'Painel onde ficam os disjuntores e DRs que protegem os circuitos da instalação.', category: 'Componentes' },
  { term: 'Resistência', definition: 'Oposição à passagem de corrente elétrica, medida em Ohms (Ω).', category: 'Conceitos' },
  { term: 'Sobrecarga', definition: 'Situação em que a corrente excede o limite do circuito, causando aquecimento.', category: 'Problemas' },
  { term: 'Tensão (V)', definition: 'Diferença de potencial elétrico entre dois pontos. Medida em Volts (V).', category: 'Conceitos' },
  { term: 'Terra', definition: 'Condutor de proteção ligado à terra. Verde ou verde/amarelo. Protege contra choques.', category: 'Componentes' },
  { term: 'Tomada', definition: 'Ponto de conexão onde se ligam aparelhos elétricos à rede.', category: 'Componentes' },
  { term: 'Volt (V)', definition: 'Unidade de medida da tensão elétrica.', category: 'Unidades' },
  { term: 'Watt (W)', definition: 'Unidade de medida da potência elétrica.', category: 'Unidades' },
];

export default function DicionarioScreen() {
  const [search, setSearch] = useState<string>('');

  const filteredEntries = useMemo(() => {
    if (!search.trim()) return DICTIONARY;
    
    const query = search.toLowerCase();
    return DICTIONARY.filter(
      (entry) =>
        entry.term.toLowerCase().includes(query) ||
        entry.definition.toLowerCase().includes(query)
    );
  }, [search]);

  const categories = useMemo(() => {
    const cats = new Set(filteredEntries.map((e) => e.category));
    return Array.from(cats).sort();
  }, [filteredEntries]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Search size={20} color={Colors.light.textSecondary} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar termo..."
            placeholderTextColor={Colors.light.textSecondary}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {filteredEntries.length === 0 ? (
          <View style={styles.emptyState}>
            <BookOpen size={48} color={Colors.light.textSecondary} />
            <Text style={styles.emptyText}>Nenhum termo encontrado</Text>
            <Text style={styles.emptySubtext}>
              Tente buscar por outra palavra
            </Text>
          </View>
        ) : (
          categories.map((category) => {
            const entries = filteredEntries.filter((e) => e.category === category);
            
            return (
              <View key={category} style={styles.categorySection}>
                <Text style={styles.categoryTitle}>{category}</Text>
                <View style={styles.entriesList}>
                  {entries.map((entry, index) => (
                    <View key={index} style={styles.entryCard}>
                      <Text style={styles.entryTerm}>{entry.term}</Text>
                      <Text style={styles.entryDefinition}>{entry.definition}</Text>
                    </View>
                  ))}
                </View>
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: Colors.light.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginTop: 8,
  },
  categorySection: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.primary,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  entriesList: {
    gap: 12,
  },
  entryCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  entryTerm: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 6,
  },
  entryDefinition: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
});
