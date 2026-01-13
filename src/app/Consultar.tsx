import { View, Button, Alert, StyleSheet, FlatList } from 'react-native';
import { useState, useEffect } from 'react';
import { useClienteDataBase, ClienteDataBase } from '@/database/useClienteDataBase';
import { useNavigation } from "expo-router";
import { Cliente } from "@/components/Cliente";
import { Input } from "@/components/Input";
import { Texto } from '@/components/Texto';
import { useRouter } from 'expo-router';

export default function Consultar(){
    const [id, setId] = useState("")
    const [nome, setNome] = useState("")
    const [telefone, setTelefone] = useState("")
    const [endereco, setEndereco] = useState("")
    const [busca, setBusca] = useState("")
    const [cliente, setCliente] = useState<ClienteDataBase[]>()
    const clienteDataBase = useClienteDataBase()
    const router = useRouter()

    async function list(){
        try{
            const response = await clienteDataBase.consultar(busca)
            setCliente(response)
        }catch(error){
            console.log(error)
        }
    }//Consultar tudo

    async function details(item:ClienteDataBase){
        setId(String(item.id))
        setNome(item.nome)
        setTelefone(item.telefone)
        setEndereco(item.endereco)
    }//detalhar a estrutura de tela

    async function salvarAtualizacao(){
        try{
           if(id){
                atualizar()
           }
        }catch(error){
            console.log(error)
        }
        setId("")
        setNome("")
        setTelefone("")
        setEndereco("")
        await list()
    }//fim do inserir

    async function remove(id:number){
        try{
            await clienteDataBase.remove(id)
            await list()
        }catch(error){
            console.log(error)
        }
    }//fim do excluir

    async function atualizar(){
        try{
            const response = await clienteDataBase.atualizar({
                id: Number(id),
                nome, 
                telefone,
                endereco
            })

            Alert.alert("Cliente Atualizado!")
        }catch(error){
            console.log(error)
        }
    }//fim do atualizar

    //Para carregar a lista utiliza-se esse comando
    useEffect(() => {list()}, [busca] )

    //Método para excluir


    return (
        <View style={styles.container}>
            <Texto>Consultar</Texto>
            <Input placeholder="Pesquisar" onChangeText={setBusca} />

            <Button title="Atualizar" onPress={salvarAtualizacao}/>

            <View style={styles.flat}>
                <FlatList 
                    data={cliente}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({item}) => <Cliente data={item} onEditar={() => router.push({pathname:'/Atualizar', params: item})} onDelete={() => remove(item.id)}/>}
                    contentContainerStyle={{gap:16}}
                />
            </View>

            <View style={styles.botao}>
                <Button title="Voltar" onPress={() => router.push('/Index')}/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        padding: 10,
        width: "100%",
        height: "100%",       
        justifyContent: "center",
        marginTop: 20,
    },
    botao:{
        width: "100%",
        height: 100,
        justifyContent: "center",
        borderRadius: 10,
    },
    flat:{
        padding: 10,
        width: "100%",
        height: 300,
        backgroundColor: "#898989",
    },
});