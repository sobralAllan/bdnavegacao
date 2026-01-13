import { View, TextInput, Text, Button, StyleSheet, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { useClienteDataBase, ClienteDataBase } from '@/database/useClienteDataBase';
import { useNavigation } from "expo-router";
import { Input } from '@/components/Input';
import { Texto } from '@/components/Texto';
import { useRouter } from 'expo-router';

export default function Index(){
    const [nome, setNome] = useState("")
    const [telefone, setTelefone] = useState("")
    const [endereco, setEndereco] = useState("")
    const [cliente, setCliente] = useState<ClienteDataBase[]>()
    const clienteDataBase = useClienteDataBase()
    const rota = useRouter()

    async function create(){
        try{
            const response = await clienteDataBase.create({
                nome,
                telefone,
                endereco
            })   

            //Mostrar que cadastrou
            Alert.alert("Cliente cadastrado com o ID: " + response.insertedRowId)
        }catch(error){
            console.log(error)
        }
        setNome("");
        setTelefone("");
        setEndereco("");
        
    }//fim do inserir


    return (
        <View style={styles.container}>
            <Texto>Home</Texto>
            <Input placeholder="Nome" onChangeText={setNome} value={nome}/>

            <Input placeholder="Telefone" onChangeText={setTelefone} value={telefone}/>

            <Input placeholder="Endereço" onChangeText={setEndereco} value={endereco}/>

            <Button title="Cadastrar" onPress={create}/>
            <Button title="Consultar" onPress={() => rota.push('/Consultar')}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        width: "100%",
        height: "100%",
        alignContent: "space-between",
        verticalAlign: "middle",
        justifyContent: "center",
        alignItems: "stretch",
        borderRadius: 10,
        padding: 10,
    },
    
});