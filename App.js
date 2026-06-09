import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, StatusBar, TextInput, ScrollView, KeyboardAvoidingView, Platform, Keyboard, Alert, SafeAreaView } from 'react-native';
import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';

// ==========================================
// SUB-TELA INTERNA: PASSO 2 (ADICIONAR PRODUTOS)
// ==========================================
function AdicionarProdutosScreen({ onVoltar, onValidarItem, isDarkMode, packingHeaderBg, themeBg, themeBox, themeTxt, themeSub, themeBorder }) {
  const [skuActive, setSkuActive] = useState(false);
  const [skuNumber, setSkuNumber] = useState('');

  const buscarProduto = () => {
    Keyboard.dismiss();
    if (skuNumber.trim().toUpperCase() === 'CAN350PT') {
      onValidarItem();
      setSkuNumber('');
      setSkuActive(false);
    } else {
      Alert.alert("Produto não encontrado", "Insira o SKU de demonstração correto:\nCAN350PT");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeBg }}>
      <StatusBar barStyle="light-content" backgroundColor={packingHeaderBg} />
      <View style={{ height: 75, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, backgroundColor: packingHeaderBg, paddingTop: 15 }}>
        <TouchableOpacity onPress={onVoltar} style={{ width: 40, alignItems: 'center' }}><Text style={{ color: '#FFF', fontSize: 28 }}>←</Text></TouchableOpacity>
        <Text style={{ color: '#FFF', fontSize: 20, fontWeight: '600' }}>Embalar pedido</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: themeBox, paddingHorizontal: 20, paddingVertical: 12, borderBottomWidth: 1, borderColor: themeBorder }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: themeTxt }}>NF: 123.456</Text>
          <Text style={{ fontSize: 12, color: themeSub, marginTop: 2 }}>Iniciado em: 02/06/2026 12:11</Text>
        </View>
        <View style={{ backgroundColor: '#0A59C4', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 }}>
          <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' }}>Itens: 0</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 30, alignItems: 'center' }} keyboardShouldPersistTaps="handled">
        <Text style={{ fontWeight: 'bold', fontSize: 13, color: isDarkMode ? '#38A149' : '#215933' }}>2º PASSO</Text>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 4, color: themeTxt, textAlign: 'center' }}>Adicione os produtos desta caixa</Text>

        {!skuActive ? (
          <TouchableOpacity style={{ width: '100%', borderRadius: 24, paddingVertical: 22, marginTop: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: packingHeaderBg }} onPress={onValidarItem}>
            <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 15 }}>📷 LER CÓDIGO DO PRODUTO</Text>
            <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 }}>Usar câmera para ler o código</Text>
          </TouchableOpacity>
        ) : null}

        {!skuActive && (
          <View style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 20, width: '100%' }}>
            <View style={{ flex: 1, height: 1, backgroundColor: themeBorder }} />
            <Text style={{ paddingHorizontal: 10, fontSize: 13, fontWeight: 'bold', color: themeSub }}>ou</Text>
            <View style={{ flex: 1, height: 1, backgroundColor: themeBorder }} />
          </View>
        )}

        {!skuActive ? (
          <TouchableOpacity style={{ width: '100%', borderRadius: 24, padding: 20, borderWidth: 1, alignItems: 'center', backgroundColor: themeBox, borderColor: themeBorder }} onPress={() => setSkuActive(true)}>
            <Text style={{ fontWeight: 'bold', fontSize: 15, color: themeTxt }}>⌨️ DIGITAR CÓDIGO DO PRODUTO</Text>
            <Text style={{ fontSize: 12, color: themeSub, marginTop: 2 }}>Digite o SKU ou EAN</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: '100%', borderRadius: 24, padding: 18, borderWidth: 1.5, marginTop: 10, backgroundColor: themeBox, borderColor: isDarkMode ? '#38A149' : '#215933' }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: themeTxt, marginBottom: 10 }}>Escaneie ou digite o SKU/EAN</Text>
            <TextInput 
              style={{ height: 50, borderWidth: 1.5, borderRadius: 12, paddingHorizontal: 14, fontSize: 16, color: themeTxt, backgroundColor: isDarkMode ? '#1F2336' : '#F8FAFC', borderColor: themeBorder }} 
              placeholder="Digite CAN350PT" 
              placeholderTextColor="#A0A0A0" 
              autoFocus 
              value={skuNumber} 
              onChangeText={setSkuNumber} 
            />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
              <TouchableOpacity style={{ width: '48%', height: 42, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#E53E3E' }} onPress={() => setSkuActive(false)}>
                <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Voltar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ width: '48%', height: 42, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: isDarkMode ? '#38A149' : '#215933' }} onPress={buscarProduto}>
                <Text style={{ color: '#FFF', fontWeight: 'bold' }}>Buscar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderTopWidth: 1, backgroundColor: themeBox, borderColor: themeBorder, position: 'absolute', bottom: 0, left: 0, right: 0, height: 85 }}>
        <View style={{ flex: 0.3, backgroundColor: '#FFFDF5', borderRadius: 14, borderWidth: 1, borderColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#B45309', fontSize: 12, fontWeight: 'bold' }}>⚠️ PENDENTE</Text>
        </View>
        <TouchableOpacity style={{ flex: 0.65, borderRadius: 14, justifyContent: 'center', alignItems: 'center', backgroundColor: packingHeaderBg }} onPress={onVoltar}>
          <Text style={{ color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 }}>✓ FINALIZAR PEDIDO</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ==========================================
// SUB-TELA INTERNA: PASSO 3 (VALIDAR ITEM)
// ==========================================
function ValidarItemScreen({ onConfirmar, onCancelar, themeBg, themeBox, themeTxt, themeSub, themeBorder }) {
  const [quantidade, setQuantidade] = useState(1);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: themeBg }}>
      <StatusBar barStyle="light-content" backgroundColor="#1A2433" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 18, height: 70, backgroundColor: '#1A2433', alignItems: 'center', paddingTop: 15 }}>
        <TouchableOpacity onPress={onCancelar} style={{ width: 40 }}><Text style={{ color: '#FFF', fontSize: 22, fontWeight: 'bold' }}>←</Text></TouchableOpacity>
        <Text style={{ color: '#FFFFFF', fontSize: 18, fontWeight: '700' }}>Validar item</Text>
        <TouchableOpacity onPress={onCancelar} style={{ width: 40 }}><Text style={{ color: '#FFF', fontSize: 22, fontWeight: 'bold' }}>✕</Text></TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 22, alignItems: 'center' }}>
        <View style={{ width: '100%', height: 180, backgroundColor: '#FEF3C7', borderRadius: 16, justifyContent: 'center', alignItems: 'center', opacity: 0.9 }}>
          <Text style={{ fontSize: 60, textAlign: 'center' }}>☕</Text>
        </View>

        <View style={{ width: '100%', borderRadius: 16, padding: 20, marginTop: 20, borderWidth: 1, backgroundColor: themeBox, borderColor: themeBorder, elevation: 2 }}>
          <Text style={{ fontSize: 18, fontWeight: '800', marginBottom: 12, color: themeTxt }}>CANECA PRETA 350ML</Text>
          <Text style={{ fontSize: 14, marginTop: 4, color: themeSub }}><Text style={{ fontWeight: 'bold' }}>SKU:</Text> CAN350PT</Text>
          <Text style={{ fontSize: 14, marginTop: 4, color: themeSub }}><Text style={{ fontWeight: 'bold' }}>EAN:</Text> 7891234567890</Text>
          
          <View style={{ width: '100%', height: 1, marginVertical: 18, backgroundColor: themeBorder }} />
          
          <Text style={{ fontSize: 13, fontWeight: '700', marginBottom: 12, color: themeSub }}>Quantidade inserida:</Text>
          
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
            <TouchableOpacity style={{ width: 54, height: 48, backgroundColor: '#EDF2F7', borderRadius: 12, justifyContent: 'center', alignItems: 'center' }} onPress={() => setQuantidade(quantidade > 1 ? quantidade - 1 : 1)}>
              <Text style={{ fontSize: 24, color: '#4A5568' }}>-</Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 24, fontWeight: '800', color: themeTxt }}>{quantidade} un</Text>
            <TouchableOpacity style={{ width: 54, height: 48, backgroundColor: '#247A38', borderRadius: 12, justifyContent: 'center', alignItems: 'center' }} onPress={() => setQuantidade(quantidade + 1)}>
              <Text style={{ fontSize: 24, color: '#FFF' }}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={{ width: '100%', height: 52, backgroundColor: '#247A38', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 25 }} onPress={onConfirmar}>
          <Text style={{ color: '#FFFFFF', fontWeight: '700', fontSize: 15 }}>✓ Confirmar / Salvar</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// ==========================================
// COMPONENTE CORE PRINCIPAL
// ==========================================
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login'); 
  const [username, setUsername] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(true); 

  // Estado interno para interceptar e alternar entre os Passos de Embalagem
  const [passoInterno, setPassoInterno] = useState(1); // 1 = Dashboard/NF original, 2 = Produtos, 3 = Caneca

  const handleLoginSuccess = (name) => {
    setUsername(name);
    setCurrentScreen('dashboard');
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode); 
  };

  // Definição das variáveis de cores para passar para as sub-telas
  const themeBg = isDarkMode ? '#0F111A' : '#F2F4F7';          
  const themeBox = isDarkMode ? '#161926' : '#FFFFFF';         
  const themeTxt = isDarkMode ? '#FFFFFF' : '#0F111A';         
  const themeSub = isDarkMode ? '#8A8FA6' : '#535870';         
  const themeBorder = isDarkMode ? '#232845' : '#E2E8F0';      
  const packingHeaderBg = isDarkMode ? '#143A1D' : '#215933'; 

  // Se o usuário logou, o App renderiza ou as Telas Novas ou a sua Dashboard original
  if (currentScreen !== 'login') {
    if (passoInterno === 2) {
      return (
        <AdicionarProdutosScreen 
          isDarkMode={isDarkMode}
          packingHeaderBg={packingHeaderBg}
          themeBg={themeBg}
          themeBox={themeBox}
          themeTxt={themeTxt}
          themeSub={themeSub}
          themeBorder={themeBorder}
          onVoltar={() => setPassoInterno(1)}
          onValidarItem={() => setPassoInterno(3)}
        />
      );
    }

    if (passoInterno === 3) {
      return (
        <ValidarItemScreen 
          themeBg={themeBg}
          themeBox={themeBox}
          themeTxt={themeTxt}
          themeSub={themeSub}
          themeBorder={themeBorder}
          onConfirmar={() => {
            Alert.alert("Sucesso", "Item conferido e salvo!");
            setPassoInterno(2);
          }}
          onCancelar={() => setPassoInterno(2)}
        />
      );
    }

    return (
      <DashboardScreen 
        username={username} 
        initialScreen={currentScreen} 
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onLogout={() => { setPassoInterno(1); setCurrentScreen('login'); }} 
        // Injetamos um gatilho escondido na navegação para abrir a tela 2
        navigation={{ navigate: (screen) => { if(screen === 'AdicionarProdutos') setPassoInterno(2); } }}
      />
    );
  }

  return (
    <LoginScreen 
      onLoginSuccess={handleLoginSuccess} 
      isDarkMode={isDarkMode}
      toggleTheme={toggleTheme}
    />
  );
}