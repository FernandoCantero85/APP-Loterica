import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
  Image,
  TouchableOpacity,
} from 'react-native';

export default function Lotofacil() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.text}>
          Confira{' '}
          <Text
            style={styles.hyperlinkStyle}
            onPress={() =>
              Linking.openURL(
                'https://loterias.caixa.gov.br/Paginas/Lotofacil.aspx'
              )
            }>
            Agora
          </Text>{' '}
          o resultado da Lotofacil!
        </Text>

        <Image
          source={require('../../../assets/image/lotofacil.jpg')}
          style={styles.image}
        />

        <View style={styles.compra}>
          <Text style={styles.text}>
            Faça seu jogo no site da{' '}
            <Text
              style={styles.hyperlinkStyle}
              onPress={() =>
                Linking.openURL(
                  'https://www.loteriasonline.caixa.gov.br/silce-web/#/termos-de-uso'
                )
              }>
              Caixa
            </Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  container: {
    backgroundColor: 'darkorchid',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    flex: 1,
  },

  text: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  hyperlinkStyle: {
    color: 'yellow',
    textDecorationLine: 'underline',
  },

  compra: {
    borderWidth: 0,
    flex: 1,
    justifyContent: 'center',
  },

  image: {
    width: 300,
    height: 200,
    alignSelf: 'center',
    marginTop: 20,
    borderRadius: 10,
  },
});
