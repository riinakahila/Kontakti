
import { Button, StyleSheet, Text, View, FlatList } from 'react-native';
import * as Contacts from 'expo-contacts';
import { useState } from 'react';

export default function App() {

  const [contacts, setContacts] = useState([]);

  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === 'granted') {
      const { data } = await Contacts.getContactsAsync(
        { fields: [Contacts.Fields.FirstName, Contacts.Fields.LastName, Contacts.Fields.PhoneNumbers] }
      );
      if (data.length > 0) {
        setContacts(data)
      } else {
      console.log(data);
    }
  }
  }

  

  return (
    <View style={styles.container}>
      <FlatList style={styles.flatlist}
      data={contacts} 
      keyExtractor={(item) => item.id}
      renderItem={({item}) => <Text> {item.firstName || ''} {item.lastName || ''} {item.phoneNumbers?.[0]?.number || ''}</Text>} 
      />
      <Button onPress={getContacts} title='Get contacts'></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flatlist: {
    maxHeight: 500,
    marginBottom: 50,
  }
});
