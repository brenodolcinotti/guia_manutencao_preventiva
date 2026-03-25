import React from 'react';
import {
StyleSheet,
Text,
View,
SectionList,
ScrollView,
TouchableOpacity
} from 'react-native';

export default function App() {

const dados = [

{
title: 'Galpão A (Usinagem)',
data: [
{ id: '1', nome: 'Torno CNC 01', data: '15 Out 2023' },
{ id: '2', nome: 'Fresa Universal', data: '15 Out 2023' },
{ id: '3', nome: 'Retífica Cilíndrica', data: '15 Out 2023' },
{ id: '4', nome: 'Retífica PIA', data: '15 Out 2023' }
]
},

{
title: 'Galpão B (Pintura)',
data: [
{ id: '5', nome: 'Cabine de Pintura 01', data: '16 Out 2023' },
{ id: '6', nome: 'Compressor Industrial', data: '16 Out 2023' },
{ id: '7', nome: 'Esteira de Secagem', data: '16 Out 2023' }
]
},

{
title: 'Galpão C (Logística)',
data: [
{ id: '8', nome: 'Empilhadeira 01', data: '17 Out 2023' },
{ id: '9', nome: 'Esteira Transportadora', data: '17 Out 2023' },
{ id: '10', nome: 'Balança Industrial', data: '17 Out 2023' }
]
}

];

return (

<View style={styles.container}>

{/* Filtros Rápidos */}
<ScrollView 
horizontal={true}
showsHorizontalScrollIndicator={false}
style={styles.filtros}
>

{['Urgente','Programada','Concluída','Atrasada','Em Análise'].map((item,index)=>(
<TouchableOpacity key={index} style={styles.botaoFiltro}>
<Text style={styles.textoFiltro}>{item}</Text>
</TouchableOpacity>
))}

</ScrollView>


{/* Lista Agrupada */}
<SectionList

sections={dados}

keyExtractor={(item)=>item.id}

stickySectionHeadersEnabled={true}

renderSectionHeader={({section}) => (

<View style={styles.header}>

<Text style={styles.headerTexto}>
{section.title}
</Text>

</View>

)}

renderItem={({item}) => (

<View style={styles.card}>

<View style={styles.dot}></View>

<View>

<Text style={styles.titulo}>
{item.nome}
</Text>

<Text style={styles.subtitulo}>
{`Manutenção: ${item.data}`}
</Text>

</View>

</View>

)}

/>

</View>

);
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#e9eef2'
},

filtros:{
marginTop:40,
paddingVertical:10,
paddingLeft:10
},

botaoFiltro:{
backgroundColor:'#c81d1d',
paddingVertical:8,   
paddingHorizontal:15,
borderRadius:20,
marginRight:10,
elevation:3,
justifyContent:'center'
},

textoFiltro:{
color:'#fff',
fontWeight:'bold'
},

header:{
backgroundColor:'#e0e0e0',
padding:15,
marginHorizontal:10,
borderRadius:8,
marginTop:10
},

headerTexto:{
fontSize:18,
fontWeight:'bold'
},

card:{
backgroundColor:'#fff',
marginHorizontal:15,
marginVertical:8,
padding:15,
borderRadius:15,
flexDirection:'row',
alignItems:'center',
elevation:4
},

dot:{
width:12,
height:12,
backgroundColor:'#ff8c00',
borderRadius:10,
marginRight:10
},

titulo:{
fontSize:18,
fontWeight:'bold'
},

subtitulo:{
fontSize:14,
color:'#555'
}

});