import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Zap,
  Activity,
  Radio,
  Lightbulb,
  GitBranch,
  Shield,
  FileText,
  Waves,
} from 'lucide-react-native';

import Colors from '@/constants/colors';

interface Concept {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  details: string[];
  formula?: string;
  example?: string;
}

const CONCEPTS: Concept[] = [
  {
    id: 'voltage',
    title: 'Tensão Elétrica (V)',
    icon: Zap,
    description: 'Diferença de potencial elétrico entre dois pontos',
    details: [
      'Medida em Volts (V)',
      'É a "força" que empurra os elétrons',
      'No Brasil: 127V ou 220V (tensão alternada)',
      'Pilhas e baterias: 1.5V, 9V, 12V (tensão contínua)',
      'Quanto maior a tensão, maior a capacidade de realizar trabalho',
    ],
    formula: 'V = R × I',
    example: 'Uma tomada de 127V fornece energia para aparelhos funcionarem',
  },
  {
    id: 'current',
    title: 'Corrente Elétrica (A)',
    icon: Activity,
    description: 'Fluxo de elétrons através de um condutor',
    details: [
      'Medida em Amperes (A)',
      'É a quantidade de carga que passa por segundo',
      'Flui do polo positivo para o negativo',
      'Corrente alta pode causar aquecimento nos fios',
      'Disjuntores protegem contra correntes excessivas',
    ],
    formula: 'I = V / R',
    example: 'Um chuveiro de 5500W consome cerca de 25A em 220V',
  },
  {
    id: 'resistance',
    title: 'Resistência (Ω)',
    icon: Radio,
    description: 'Oposição à passagem da corrente elétrica',
    details: [
      'Medida em Ohms (Ω)',
      'Depende do material, comprimento e espessura',
      'Materiais condutores têm baixa resistência (cobre, alumínio)',
      'Materiais isolantes têm alta resistência (borracha, plástico)',
      'Resistência gera calor quando passa corrente',
    ],
    formula: 'R = V / I',
    example: 'O filamento de uma lâmpada incandescente tem alta resistência',
  },
  {
    id: 'power',
    title: 'Potência (W)',
    icon: Lightbulb,
    description: 'Taxa de consumo ou fornecimento de energia',
    details: [
      'Medida em Watts (W) ou Quilowatts (kW)',
      'Indica quanto trabalho é realizado por segundo',
      '1 kW = 1000 W',
      'Aparelhos com maior potência consomem mais energia',
      'Potência = Tensão × Corrente',
    ],
    formula: 'P = V × I',
    example: 'Uma geladeira de 150W consome menos energia que um chuveiro de 5500W',
  },
  {
    id: 'ohm',
    title: 'Lei de Ohm',
    icon: GitBranch,
    description: 'Relação fundamental entre tensão, corrente e resistência',
    details: [
      'V = R × I (Tensão = Resistência × Corrente)',
      'Se aumentar a tensão, aumenta a corrente',
      'Se aumentar a resistência, diminui a corrente',
      'Base para todos os cálculos elétricos',
      'Vale para circuitos ôhmicos (resistores)',
    ],
    formula: 'V = R × I',
    example: 'Aplicando 12V em uma resistência de 4Ω, passa uma corrente de 3A',
  },
  {
    id: 'acdc',
    title: 'AC vs DC',
    icon: Waves,
    description: 'Corrente Alternada e Corrente Contínua',
    details: [
      'DC (Corrente Contínua): fluxo constante em uma direção',
      'AC (Corrente Alternada): fluxo que muda de direção',
      'Tomadas residenciais: AC 60Hz (60 ciclos por segundo)',
      'Pilhas e baterias: DC',
      'AC é mais eficiente para transmissão a longas distâncias',
    ],
    example: 'Carregador de celular converte AC (tomada) em DC (bateria)',
  },
  {
    id: 'breakers',
    title: 'Disjuntores e DR',
    icon: Shield,
    description: 'Dispositivos de proteção elétrica',
    details: [
      'Disjuntor: protege contra sobrecarga e curto-circuito',
      'DR (Diferencial Residual): protege contra choque elétrico',
      'Disjuntor desliga quando corrente ultrapassa o limite',
      'DR detecta fuga de corrente (ex: fio fase tocando água)',
      'NBR 5410: DR obrigatório em banheiros e áreas molhadas',
    ],
    example: 'Se você toca um fio desencapado, o DR desliga em milissegundos',
  },
  {
    id: 'wires',
    title: 'Cores dos Fios',
    icon: FileText,
    description: 'Padronização NBR 5410',
    details: [
      'Azul claro: Neutro (retorno da corrente)',
      'Verde ou Verde/Amarelo: Terra (proteção)',
      'Vermelho, Preto ou Marrom: Fase (energizado)',
      'NUNCA use verde ou azul claro para fase',
      'Sempre confirme com multímetro antes de trabalhar',
    ],
    example: 'Em uma tomada: azul (neutro), verde (terra), vermelho (fase)',
  },
];

export default function ConceitosScreen() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleConcept = (id: string) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Conceitos Fundamentais</Text>
      <Text style={styles.subtitle}>
        Domine os fundamentos da eletricidade
      </Text>

      <View style={styles.conceptsList}>
        {CONCEPTS.map((concept) => {
          const IconComponent = concept.icon;
          const isExpanded = expanded === concept.id;

          return (
            <View key={concept.id} style={styles.conceptCard}>
              <TouchableOpacity
                style={styles.conceptHeader}
                onPress={() => toggleConcept(concept.id)}
                activeOpacity={0.7}
              >
                <View style={styles.conceptIconContainer}>
                  <IconComponent size={28} color={Colors.success} strokeWidth={2} />
                </View>
                <View style={styles.conceptHeaderText}>
                  <Text style={styles.conceptTitle}>{concept.title}</Text>
                  <Text style={styles.conceptDescription}>
                    {concept.description}
                  </Text>
                </View>
                <Text style={styles.expandIcon}>{isExpanded ? '−' : '+'}</Text>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.conceptDetails}>
                  <View style={styles.detailsList}>
                    {concept.details.map((detail, index) => (
                      <View key={index} style={styles.detailItem}>
                        <View style={styles.detailBullet} />
                        <Text style={styles.detailText}>{detail}</Text>
                      </View>
                    ))}
                  </View>

                  {concept.formula && (
                    <View style={styles.formulaBox}>
                      <Text style={styles.formulaLabel}>Fórmula:</Text>
                      <Text style={styles.formulaText}>{concept.formula}</Text>
                    </View>
                  )}

                  {concept.example && (
                    <View style={styles.exampleBox}>
                      <Text style={styles.exampleLabel}>💡 Exemplo prático:</Text>
                      <Text style={styles.exampleText}>{concept.example}</Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    marginBottom: 24,
  },
  conceptsList: {
    gap: 12,
  },
  conceptCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  conceptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  conceptIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.success + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  conceptHeaderText: {
    flex: 1,
  },
  conceptTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  conceptDescription: {
    fontSize: 13,
    color: Colors.light.textSecondary,
    lineHeight: 18,
  },
  expandIcon: {
    fontSize: 28,
    fontWeight: '300' as const,
    color: Colors.success,
    width: 32,
    textAlign: 'center',
  },
  conceptDetails: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    backgroundColor: Colors.success + '05',
  },
  detailsList: {
    paddingTop: 16,
    gap: 10,
  },
  detailItem: {
    flexDirection: 'row',
    paddingRight: 8,
  },
  detailBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
    marginTop: 7,
    marginRight: 12,
    marginLeft: 4,
  },
  detailText: {
    flex: 1,
    fontSize: 14,
    color: Colors.light.text,
    lineHeight: 20,
  },
  formulaBox: {
    marginTop: 16,
    backgroundColor: Colors.light.card,
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  formulaLabel: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.light.textSecondary,
    marginBottom: 4,
  },
  formulaText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.primary,
    fontFamily: 'monospace' as const,
  },
  exampleBox: {
    marginTop: 12,
    backgroundColor: Colors.secondary + '15',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: Colors.secondary,
  },
  exampleLabel: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 4,
  },
  exampleText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
});
