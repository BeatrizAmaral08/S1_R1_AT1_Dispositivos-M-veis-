import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert, 
  ImageBackground 
} from 'react-native';

export default function App() {

  // ALTERADO: estados iniciando como string vazia
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  // NOVO: controla se a senha está visível
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const realizarLogin = () => {

    // VALIDAÇÃO: campos vazios
    if (email === '' || senha === '') {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    // NOVO: validação simples de email
    if (!email.includes('@')) {
      Alert.alert("Erro", "Digite um e-mail válido!");
      return;
    }

    Alert.alert("Bem-vindo(a)", email);
  }

  // NOVO: função esqueci senha
  const esqueciSenha = () => {
    Alert.alert("Recuperação de senha", "Link enviado para seu e-mail!");
  }

  // NOVO: função continuar
  const continuarConta = () => {
    Alert.alert("Continuação", "Redirecionando...");
  }

  return (
    <ImageBackground
      source={{
        uri:('https://i.pinimg.com/736x/18/0d/6c/180d6c15854dd9b81e0ef20bd087cd9a.jpg')
      }}
      resizeMode="cover"
      style={styles.fundo}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>ÁREA DE LOGIN</Text>
        <TextInput 
          placeholder="Digite seu e-mail"
          style={styles.input} 
          onChangeText={setEmail}
          keyboardType="email-address"
          value={email} 
        />
        <View style={styles.senhaContainer}>
          <TextInput 
            placeholder="Digite sua senha"
            style={styles.inputSenha}
            secureTextEntry={!mostrarSenha} 
            onChangeText={setSenha}
            value={senha}
          />
          <TouchableOpacity
            onPress={() => setMostrarSenha(!mostrarSenha)}
            style={styles.botaoOlho}
          >
            <Text>
              {mostrarSenha ? '🔓' : '🔒'} 
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.botao}
          onPress={realizarLogin}
        >
          <Text style={styles.textoBotao}>Confirmar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={esqueciSenha}>
          <Text style={styles.forgotPassword}>
            Esqueci minha senha
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={continuarConta}>
          <Text style={styles.continuarConta}>
            Já tem uma conta? Continuar
          </Text>
        </TouchableOpacity>

      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({

  container:{
    width: '75%', 
    justifyContent: 'center',
    padding: 30, 
    borderRadius: 20,
    backgroundColor: '#ece5e5'
  },

  fundo:{
    flex: 1,
    justifyContent:'center',
    alignItems: 'center'
  },

  titulo:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#000000'
  },

  input:{
    backgroundColor:'#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
    padding: 15,
    borderRadius: 5
  },

  senhaContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:'#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 20
  },

  inputSenha:{
    flex: 1,
    padding: 15
  },

  botaoOlho:{
    paddingHorizontal: 15
  },

  botao:{
    backgroundColor:'#000000',
    padding: 15,
    borderRadius: 10,
    marginTop:10
  },

  textoBotao:{
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 15
  },

  forgotPassword:{
    fontWeight: 'bold',
    paddingTop: 15,
    color:'#000000',
    textDecorationLine: 'underline',
    textAlign: 'center'
  },

  continuarConta:{
    fontWeight: 'bold',
    paddingTop: 10,
    color:'#1e90ff', 
    textAlign: 'center'
  }

});