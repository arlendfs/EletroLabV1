import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Calculator, Zap, Cable, TrendingUp, Shield } from 'lucide-react-native';

import Colors from '@/constants/colors';

type CalculatorType = 'power' | 'wire' | 'consumption' | 'breaker';

interface CalculatorResult {
  result: string;
  steps: string[];
  formula: string;
}

export default function CalculadorasScreen() {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorType>('power');

  const [voltage, setVoltage] = useState<string>('');
  const [current, setCurrent] = useState<string>('');
  
  const [wireLength, setWireLength] = useState<string>('');
  const [wireCurrent, setWireCurrent] = useState<string>('');
  
  const [devicePower, setDevicePower] = useState<string>('');
  const [hoursPerDay, setHoursPerDay] = useState<string>('');
  const [daysPerMonth, setDaysPerMonth] = useState<string>('30');
  const [kwHPrice, setKwHPrice] = useState<string>('0.80');
  
  const [totalPower, setTotalPower] = useState<string>('');
  const [breakerVoltage, setBreakerVoltage] = useState<string>('127');

  const [result, setResult] = useState<CalculatorResult | null>(null);

  const calculatePower = () => {
    const v = parseFloat(voltage);
    const i = parseFloat(current);

    if (isNaN(v) || isNaN(i)) {
      setResult({
        result: 'Erro: Valores inválidos',
        steps: ['Digite valores numéricos válidos para tensão e corrente'],
        formula: 'P = V × I',
      });
      return;
    }

    const p = v * i;

    setResult({
      result: `${p.toFixed(2)} W`,
      steps: [
        `1. Fórmula: P = V × I`,
        `2. Substituindo os valores: P = ${v}V × ${i}A`,
        `3. Calculando: P = ${p.toFixed(2)}W`,
        `4. Resultado final: ${p.toFixed(2)} Watts`,
      ],
      formula: 'P = V × I (Potência = Tensão × Corrente)',
    });
  };

  const calculateWire = () => {
    const length = parseFloat(wireLength);
    const current = parseFloat(wireCurrent);

    if (isNaN(length) || isNaN(current)) {
      setResult({
        result: 'Erro: Valores inválidos',
        steps: ['Digite valores numéricos válidos para comprimento e corrente'],
        formula: 'Dimensionamento por corrente e distância',
      });
      return;
    }

    let bitola = '1.5mm²';
    let explanation = '';

    if (current <= 10) {
      bitola = '1.5mm²';
      explanation = 'Para correntes até 10A em circuitos residenciais';
    } else if (current <= 15) {
      bitola = '2.5mm²';
      explanation = 'Para correntes até 15A (tomadas gerais)';
    } else if (current <= 20) {
      bitola = '4.0mm²';
      explanation = 'Para correntes até 20A (circuitos especiais)';
    } else if (current <= 25) {
      bitola = '6.0mm²';
      explanation = 'Para correntes até 25A (chuveiros pequenos)';
    } else if (current <= 32) {
      bitola = '10.0mm²';
      explanation = 'Para correntes até 32A (chuveiros médios)';
    } else {
      bitola = '16.0mm²';
      explanation = 'Para correntes acima de 32A (cargas pesadas)';
    }

    if (length > 30) {
      setResult({
        result: `${bitola} (Atenção: distância longa!)`,
        steps: [
          `1. Corrente do circuito: ${current}A`,
          `2. Comprimento do cabo: ${length}m`,
          `3. Bitola recomendada pela corrente: ${bitola}`,
          `4. ⚠️ IMPORTANTE: Para distâncias acima de 30m, considere aumentar a bitola para compensar a queda de tensão`,
          `5. ${explanation}`,
        ],
        formula: 'Dimensionamento NBR 5410',
      });
    } else {
      setResult({
        result: bitola,
        steps: [
          `1. Corrente do circuito: ${current}A`,
          `2. Comprimento do cabo: ${length}m`,
          `3. Consultando tabela NBR 5410...`,
          `4. Bitola recomendada: ${bitola}`,
          `5. ${explanation}`,
        ],
        formula: 'Dimensionamento NBR 5410',
      });
    }
  };

  const calculateConsumption = () => {
    const p = parseFloat(devicePower);
    const h = parseFloat(hoursPerDay);
    const d = parseFloat(daysPerMonth);
    const price = parseFloat(kwHPrice);

    if (isNaN(p) || isNaN(h) || isNaN(d) || isNaN(price)) {
      setResult({
        result: 'Erro: Valores inválidos',
        steps: ['Digite valores numéricos válidos'],
        formula: 'Consumo = (Potência × Horas × Dias) / 1000',
      });
      return;
    }

    const consumoMensal = (p * h * d) / 1000;
    const custoMensal = consumoMensal * price;

    setResult({
      result: `${consumoMensal.toFixed(2)} kWh/mês`,
      steps: [
        `1. Potência do aparelho: ${p}W`,
        `2. Uso diário: ${h} horas`,
        `3. Dias no mês: ${d} dias`,
        `4. Consumo total em Wh: ${p} × ${h} × ${d} = ${(p * h * d).toFixed(0)}Wh`,
        `5. Convertendo para kWh: ${(p * h * d).toFixed(0)} ÷ 1000 = ${consumoMensal.toFixed(2)}kWh`,
        `6. Custo mensal: ${consumoMensal.toFixed(2)}kWh × R$${price} = R$${custoMensal.toFixed(2)}`,
      ],
      formula: 'kWh = (Watts × Horas × Dias) / 1000',
    });
  };

  const calculateBreaker = () => {
    const p = parseFloat(totalPower);
    const v = parseFloat(breakerVoltage);

    if (isNaN(p) || isNaN(v)) {
      setResult({
        result: 'Erro: Valores inválidos',
        steps: ['Digite valores numéricos válidos'],
        formula: 'I = P / V',
      });
      return;
    }

    const i = p / v;
    let breaker = 10;

    const breakerSizes = [10, 15, 20, 25, 30, 35, 40, 50, 60, 70];
    for (const size of breakerSizes) {
      if (i <= size * 0.8) {
        breaker = size;
        break;
      }
    }

    setResult({
      result: `${breaker}A`,
      steps: [
        `1. Potência total: ${p}W`,
        `2. Tensão: ${v}V`,
        `3. Calculando corrente: I = P ÷ V`,
        `4. I = ${p} ÷ ${v} = ${i.toFixed(2)}A`,
        `5. Disjuntor deve suportar 125% da corrente: ${i.toFixed(2)} × 1.25 = ${(i * 1.25).toFixed(2)}A`,
        `6. Disjuntor padrão recomendado: ${breaker}A`,
      ],
      formula: 'I = P / V (Corrente = Potência / Tensão)',
    });
  };

  const renderCalculator = () => {
    switch (activeCalculator) {
      case 'power':
        return (
          <View>
            <Text style={styles.calcDescription}>
              Calcule a potência elétrica conhecendo tensão e corrente
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tensão (V)</Text>
              <TextInput
                style={styles.input}
                value={voltage}
                onChangeText={setVoltage}
                keyboardType="numeric"
                placeholder="Ex: 127"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Corrente (A)</Text>
              <TextInput
                style={styles.input}
                value={current}
                onChangeText={setCurrent}
                keyboardType="numeric"
                placeholder="Ex: 10"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <TouchableOpacity style={styles.calcButton} onPress={calculatePower}>
              <Text style={styles.calcButtonText}>Calcular Potência</Text>
            </TouchableOpacity>
          </View>
        );

      case 'wire':
        return (
          <View>
            <Text style={styles.calcDescription}>
              Dimensione o fio correto conforme corrente e distância
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Corrente (A)</Text>
              <TextInput
                style={styles.input}
                value={wireCurrent}
                onChangeText={setWireCurrent}
                keyboardType="numeric"
                placeholder="Ex: 15"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Comprimento do cabo (m)</Text>
              <TextInput
                style={styles.input}
                value={wireLength}
                onChangeText={setWireLength}
                keyboardType="numeric"
                placeholder="Ex: 20"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <TouchableOpacity style={styles.calcButton} onPress={calculateWire}>
              <Text style={styles.calcButtonText}>Dimensionar Fio</Text>
            </TouchableOpacity>
          </View>
        );

      case 'consumption':
        return (
          <View>
            <Text style={styles.calcDescription}>
              Calcule o consumo e custo mensal de um aparelho
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Potência (W)</Text>
              <TextInput
                style={styles.input}
                value={devicePower}
                onChangeText={setDevicePower}
                keyboardType="numeric"
                placeholder="Ex: 1500"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Horas de uso por dia</Text>
              <TextInput
                style={styles.input}
                value={hoursPerDay}
                onChangeText={setHoursPerDay}
                keyboardType="numeric"
                placeholder="Ex: 8"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Dias por mês</Text>
              <TextInput
                style={styles.input}
                value={daysPerMonth}
                onChangeText={setDaysPerMonth}
                keyboardType="numeric"
                placeholder="Ex: 30"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Preço do kWh (R$)</Text>
              <TextInput
                style={styles.input}
                value={kwHPrice}
                onChangeText={setKwHPrice}
                keyboardType="numeric"
                placeholder="Ex: 0.80"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <TouchableOpacity style={styles.calcButton} onPress={calculateConsumption}>
              <Text style={styles.calcButtonText}>Calcular Consumo</Text>
            </TouchableOpacity>
          </View>
        );

      case 'breaker':
        return (
          <View>
            <Text style={styles.calcDescription}>
              Determine o disjuntor adequado para seu circuito
            </Text>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Potência total (W)</Text>
              <TextInput
                style={styles.input}
                value={totalPower}
                onChangeText={setTotalPower}
                keyboardType="numeric"
                placeholder="Ex: 3000"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Tensão (V)</Text>
              <TextInput
                style={styles.input}
                value={breakerVoltage}
                onChangeText={setBreakerVoltage}
                keyboardType="numeric"
                placeholder="Ex: 127 ou 220"
                placeholderTextColor={Colors.light.textSecondary}
              />
            </View>
            <TouchableOpacity style={styles.calcButton} onPress={calculateBreaker}>
              <Text style={styles.calcButtonText}>Dimensionar Disjuntor</Text>
            </TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Calculadoras Elétricas</Text>
      <Text style={styles.subtitle}>
        Ferramentas práticas com explicação passo a passo
      </Text>

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeCalculator === 'power' && styles.tabActive]}
          onPress={() => {
            setActiveCalculator('power');
            setResult(null);
          }}
        >
          <Zap size={20} color={activeCalculator === 'power' ? '#FFFFFF' : Colors.secondary} />
          <Text style={[styles.tabText, activeCalculator === 'power' && styles.tabTextActive]}>
            Potência
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeCalculator === 'wire' && styles.tabActive]}
          onPress={() => {
            setActiveCalculator('wire');
            setResult(null);
          }}
        >
          <Cable size={20} color={activeCalculator === 'wire' ? '#FFFFFF' : Colors.secondary} />
          <Text style={[styles.tabText, activeCalculator === 'wire' && styles.tabTextActive]}>
            Fios
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeCalculator === 'consumption' && styles.tabActive]}
          onPress={() => {
            setActiveCalculator('consumption');
            setResult(null);
          }}
        >
          <TrendingUp size={20} color={activeCalculator === 'consumption' ? '#FFFFFF' : Colors.secondary} />
          <Text style={[styles.tabText, activeCalculator === 'consumption' && styles.tabTextActive]}>
            Consumo
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeCalculator === 'breaker' && styles.tabActive]}
          onPress={() => {
            setActiveCalculator('breaker');
            setResult(null);
          }}
        >
          <Shield size={20} color={activeCalculator === 'breaker' ? '#FFFFFF' : Colors.secondary} />
          <Text style={[styles.tabText, activeCalculator === 'breaker' && styles.tabTextActive]}>
            Disjuntor
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.calculatorCard}>{renderCalculator()}</View>

      {result && (
        <View style={styles.resultCard}>
          <View style={styles.resultHeader}>
            <Calculator size={24} color={Colors.primary} />
            <Text style={styles.resultTitle}>Resultado</Text>
          </View>
          
          <View style={styles.resultValueContainer}>
            <Text style={styles.resultValue}>{result.result}</Text>
          </View>

          <View style={styles.formulaContainer}>
            <Text style={styles.formulaLabel}>Fórmula:</Text>
            <Text style={styles.formulaText}>{result.formula}</Text>
          </View>

          <View style={styles.stepsContainer}>
            <Text style={styles.stepsTitle}>Passo a passo:</Text>
            {result.steps.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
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
    marginBottom: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 2,
    borderColor: Colors.secondary,
    gap: 6,
  },
  tabActive: {
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.secondary,
    textAlign: 'center',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  calculatorCard: {
    backgroundColor: Colors.light.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  calcDescription: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: 20,
    lineHeight: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.light.background,
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    color: Colors.light.text,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  calcButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  calcButtonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: '#FFFFFF',
  },
  resultCard: {
    backgroundColor: Colors.primary + '10',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.light.text,
  },
  resultValueContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
  },
  resultValue: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  formulaContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  formulaLabel: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 6,
  },
  formulaText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    fontFamily: 'monospace' as const,
  },
  stepsContainer: {
    backgroundColor: Colors.light.card,
    borderRadius: 12,
    padding: 16,
  },
  stepsTitle: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.light.text,
    marginBottom: 12,
  },
  stepItem: {
    marginBottom: 8,
  },
  stepText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    lineHeight: 20,
  },
});
