import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, FlatList, Image, StyleSheet, Keyboard, SafeAreaView, StatusBar
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// dados dos carros 
const DATA_CARROS = [
  {
    id: '1',
    marca: 'Bugatti',
    modelo: 'Chiron',
    ano: 2016,
    cor: 'Azul',
    imagem: require('./img/Bugatti.png')
  },
  {
    id: '2',
    marca: 'Pagani',
    modelo: 'Huayra BC',
    ano: 2016,
    cor: 'Branco',
    imagem: require('./img/Pagani.png')
  },
  {
    id: '3',
    marca: 'McLaren',
    modelo: 'P1',
    ano: 2013,
    cor: 'Branco',
    imagem: require('./img/MclarenP1.png')
  },
  {
    id: '4',
    marca: 'Lamborghini',
    modelo: 'Aventador',
    ano: 2011,
    cor: 'Laranja',
    imagem: require('./img/Lamborghini.png')
  },
  {
    id: '5',
    marca: 'Porsche',
    modelo: '918 Spyder',
    ano: 2013,
    cor: 'Preto',
    imagem: require('./img/Porsche.png')
  },
];

// Menu
function MenuScreen({ navigation }) {
  return (
    <View style={styles.containerCenter}>
      <Text style={styles.titleMain}>Atividade Final do Val</Text>
      <Text style={styles.subTitle}>Selecione uma opção:</Text>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: '#3498db' }]} 
        onPress={() => navigation.navigate('Desconto')}
      >
        <Text style={styles.buttonText}>1. Cálculo de Desconto</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: '#2ecc71' }]} 
        onPress={() => navigation.navigate('Carros')}
      >
        <Text style={styles.buttonText}>2. Listagem de Carros</Text>
      </TouchableOpacity>
    </View>
  );
}

// tela de desconto
function DescontoScreen() {
  const [precoOriginal, setPrecoOriginal] = useState('');
  const [percentual, setPercentual] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const preco = parseFloat(precoOriginal);
    const desc = parseFloat(percentual);

    if (isNaN(preco) || isNaN(desc)) {
      alert("Digite valores válidos!");
      return;
    }

    const valorDoDesconto = (preco * desc) / 100;
    const precoFinal = preco - valorDoDesconto;

    setResultado({
      valorDesconto: valorDoDesconto.toFixed(2),
      precoFinal: precoFinal.toFixed(2)
    });
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Preço original (R$)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={precoOriginal}
        onChangeText={setPrecoOriginal}
      />

      <Text style={styles.label}>Desconto (%)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={percentual}
        onChangeText={setPercentual}
      />

      <TouchableOpacity style={styles.calcButton} onPress={calcular}>
        <Text style={styles.buttonText}>Calcular</Text>
      </TouchableOpacity>

      {resultado && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>Desconto: R$ {resultado.valorDesconto}</Text>
          <Text style={[styles.resultText, { fontWeight: 'bold' }]}>Final: R$ {resultado.precoFinal}</Text>
        </View>
      )}
    </View>
  );
}

// listagem de carros
function CarrosScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image 
        source={item.imagem} 
        style={styles.cardImage} 
        resizeMode="contain" 
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.marca} {item.modelo}</Text>
        <Text style={styles.cardText}>Ano: {item.ano}</Text>
        <Text style={styles.cardText}>Cor: {item.cor}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.listBackground}>
      <FlatList
        data={DATA_CARROS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
      />
    </View>
  );
}

// navegação
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Menu">
          <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Menu Inicial' }} />
          <Stack.Screen name="Desconto" component={DescontoScreen} options={{ title: 'Cálculo de Desconto' }} />
          <Stack.Screen name="Carros" component={CarrosScreen} options={{ title: 'Listagem de Carros' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaView>
  );
}

// styles css
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  containerCenter: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  listBackground: { flex: 1, backgroundColor: '#f0f0f0' },
  titleMain: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  subTitle: { fontSize: 16, marginBottom: 30, color: '#666' },
  label: { fontSize: 16, marginTop: 15, fontWeight: '600', color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginTop: 5, fontSize: 16 },
  button: { padding: 15, borderRadius: 8, width: '100%', marginBottom: 15, alignItems: 'center' },
  calcButton: { backgroundColor: '#000', padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  resultBox: { marginTop: 30, padding: 20, backgroundColor: '#e8f6f3', borderRadius: 8, borderWidth: 1, borderColor: '#a2d9ce' },
  resultText: { fontSize: 18, color: '#333', marginBottom: 5 },
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 20, overflow: 'hidden', elevation: 3 },
  cardImage: { width: '100%', height: 220, backgroundColor: '#fff' },
  cardContent: { padding: 15, borderTopWidth: 1, borderTopColor: '#eee' },
  cardTitle: { fontSize: 20, fontWeight: 'bold' },
  cardText: { fontSize: 16, color: '#555' },
});