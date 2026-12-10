// Formato: "# tipo de água | local" abre um grupo; cada linha seguinte é uma espécie:
// peixe | época | horário | maré/corrente | isco | amostra | preferência | técnica | movimento | tam. mín. (cm) | hipóteses
const PLACES_DATA = {
  aveiro: `
# Mar / praia | Praia de Espinho (Espinho)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto à rebentação|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma perto das pedras|15|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
# Mar / praia | Praia de Esmoriz / Barrinha (Ovar)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto à rebentação e boca da barrinha|36|Boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
# Mar / praia | Praia de Cortegaça (Ovar)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos fundões e canais|36|Boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, amêijoa, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
# Salobra | Cais da Tijosa / Canal de Ovar (Ovar)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama, sardinha|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
# Salobra | Cais do Carregal (Ovar)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, minhoca-da-lama|-|Natural|Pesca ao fundo com chumbo|Isco parado junto ao canal|19|Média a boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, casulo|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às estruturas|36|Média a boa
Solha|Out-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo (22 cm solha-da-pedra / 27 cm solha-legítima)|27|Média
# Salobra | Cais do Torrão (Válega, Ovar)
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta perto das estruturas|36|Média
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
# Salobra | Cais da Ribeira da Aldeia (Pardilhó, Estarreja)
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
# Salobra | Cais da Ribeira do Mourão (Avanca, Estarreja)
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média
# Salobra | Cais da Cova do Chegado (Murtosa)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama, sardinha|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto ao cais|36|Média
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média
# Salobra | Cais da Ribeira de Pardelhas (Murtosa)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto ao canal|36|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
# Salobra | Cais do Bico (Murtosa)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às estruturas|36|Boa
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Boa
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média a boa
Besugo / Alcorraz|Set-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, berbigão, minhoca-da-lama|-|Natural|Pesca ao fundo com chumbo|Isco pequeno junto ao fundo (18 cm besugo / 14 cm alcorraz)|18|Média a boa
# Salobra | Ponte da Varela (Torreira, Murtosa)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Minnow, vinil, passeante|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto aos pilares e correntes|36|Boa
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no canal|19|Boa
Sargo-legítimo|Mai-Out|Amanhecer / fim da tarde|Corrente moderada|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar junto às pedras da ponte|15|Média a boa
# Salobra | Cais da Béstida (Torreira, Murtosa)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama, sardinha|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto ao cais|36|Média
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média
# Salobra | Canal de Ovar / Murtosa (Carregal / Torreira)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama, sardinha|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média a boa
Solha|Out-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, camarão, berbigão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo (22 cm solha-da-pedra / 27 cm solha-legítima)|27|Média a boa
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
# Salobra | Cais do Rio Novo do Príncipe (Cacia, Aveiro)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no canal abrigado|19|Média a boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama, sardinha|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média a boa
# Mar / praia | Praia do Furadouro (Ovar)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos fundões e canais|36|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting|Pescar perto dos esporões e espuma|15|Média a boa
# Mar / praia | Praia da Torreira (Murtosa)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto à rebentação|36|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, amêijoa, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
# Mar / barra | Molhe Norte da Barra / São Jacinto (Aveiro) [Aviso: Interdito com barra condicionada ou exercícios militares na carreira de tiro; proibido pescar no lado interior do canal balizado]
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, camarão, caranguejo|Minnow, vinil, passeante|Natural / artificial|Spinning ou bóia de correr|Recolha lenta junto às pedras|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma|15|Boa
Dourada|Mai-Nov|Manhã / fim da tarde|Maré a subir|Caranguejo, mexilhão, lula|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Cavala|Mai-Out|Amanhecer / fim da tarde|Maré a subir|Sardinha|Sabiki, colher|Artificial / natural|Spinning / corrico ligeiro|Recolha rápida à superfície / meia-água|20|Boa
Carapau|Mai-Out|Fim da tarde / noite|Maré a subir|Camarão pequeno, sardinha|Sabiki, micro-vinil|Artificial / natural|Spinning ultraligeiro ou bóia|Recolha com pequenos toques a meia-água|15|Boa
Faneca|Out-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, minhoca-da-lama, sardinha|-|Natural|Pesca ao fundo com chumbo|Pescar junto ao fundo perto das pedras|17|Média a boa
Safio|Out-Mar|Noite|Maré parada ou corrente moderada|Sardinha, cavala, lula|-|Natural|Pesca ao fundo com chumbo|Isco grande e parado junto às pedras|58|Média
# Mar / praia | Praia de São Jacinto (Aveiro) [Aviso: Verificar editais da Capitania de Aveiro para interdições temporárias por exercícios militares]
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto à rebentação|36|Média a boa
Corvina|Mai-Out|Fim da tarde / noite|Maré a subir|Sardinha, choco, caranguejo|Vinil pesado, minnow|Natural / artificial|Surfcasting|Isco grande parado nos fundões|42|Média
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, amêijoa, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
# Salobra | Canal de Mira / Jardim Oudinot (Gafanha da Nazaré, Ílhavo)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto aos muros e barcos|36|Média a boa
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média a boa
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Média
Besugo / Alcorraz|Set-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, berbigão, minhoca-da-lama|-|Natural|Pesca ao fundo com chumbo|Isco pequeno junto ao fundo (18 cm besugo / 14 cm alcorraz)|18|Média a boa
# Salobra | Molhe da Meia Laranja (Praia da Barra, Ílhavo)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, camarão, caranguejo|Minnow, vinil, passeante|Natural / artificial|Spinning ou bóia de correr|Recolha lenta junto às pedras e corrente|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma perto das pedras|15|Boa
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, mexilhão|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Cavala|Mai-Out|Amanhecer / fim da tarde|Maré a subir|Sardinha|Sabiki, colher|Artificial / natural|Spinning / corrico ligeiro|Recolha rápida à superfície / meia-água|20|Média a boa
# Salobra | Forte da Barra (Gafanha da Nazaré, Ílhavo)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Minnow, vinil|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às muralhas e corrente|36|Boa
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Boa
Corvina|Mai-Out|Fim da tarde / noite|Maré a subir|Sardinha, choco, caranguejo|Vinil pesado, minnow|Natural / artificial|Spinning ou pesca ao fundo|Isco grande parado nos fundões do canal|42|Média
Sargo-legítimo|Mai-Out|Amanhecer / fim da tarde|Corrente moderada|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar junto às pedras da margem|15|Média a boa
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Média a boa
Besugo / Alcorraz|Set-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, berbigão, minhoca-da-lama|-|Natural|Pesca ao fundo com chumbo|Isco pequeno junto ao fundo (18 cm besugo / 14 cm alcorraz)|18|Média a boa
# Salobra | Triângulo / Meia Laranja (Canal de Mira, Ílhavo)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Boa
Corvina|Mai-Out|Fim da tarde / noite|Maré a subir|Sardinha, choco, caranguejo|Vinil pesado, minnow|Natural / artificial|Spinning ou pesca ao fundo|Isco grande parado nos fundões do canal|42|Média
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média a boa
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Média a boa
# Salobra | Cais da Costa Nova / Canal de Mira (Ílhavo)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo do canal|19|Boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto aos pilares e pontões|36|Média a boa
Corvina|Mai-Out|Fim da tarde / noite|Maré a subir|Sardinha, choco, caranguejo|Vinil pesado, minnow|Natural / artificial|Spinning ou pesca ao fundo|Isco grande parado nos fundões do canal|42|Média
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média a boa
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Média a boa
# Salobra | Cais da Bruxa / Gafanha da Encarnação (Ílhavo)
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, amêijoa|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, minhoca-da-lama, sardinha|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média
# Mar / barra | Molhe Sul da Barra / Costa Nova (Ílhavo) [Aviso: Molhe Sul interdito apenas com barra condicionada ou fechada; no areal adjacente da Praia do Farol é proibido pescar de 1 mai a 30 set e aos fins de semana e feriados no resto do ano]
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, camarão, caranguejo|Minnow, vinil, passeante|Natural / artificial|Spinning ou bóia de correr|Recolha lenta junto às pedras|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma|15|Boa
Dourada|Mai-Nov|Manhã / fim da tarde|Maré a subir|Caranguejo, mexilhão, lula|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Cavala|Mai-Out|Amanhecer / fim da tarde|Maré a subir|Sardinha|Sabiki, colher|Artificial / natural|Spinning / corrico ligeiro|Recolha rápida à superfície / meia-água|20|Média a boa
Carapau|Mai-Out|Fim da tarde / noite|Maré a subir|Camarão pequeno, sardinha|Sabiki, micro-vinil|Artificial / natural|Spinning ultraligeiro ou bóia|Recolha com pequenos toques a meia-água|15|Média a boa
Faneca|Out-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, minhoca-da-lama, sardinha|-|Natural|Pesca ao fundo com chumbo|Pescar junto ao fundo perto das pedras|17|Média a boa
Safio|Out-Mar|Noite|Maré parada ou corrente moderada|Sardinha, cavala, lula|-|Natural|Pesca ao fundo com chumbo|Isco grande e parado junto às pedras|58|Média
# Mar / barra | Molhes da Costa Nova (Ílhavo)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, camarão, caranguejo|Minnow, vinil, passeante|Natural / artificial|Spinning ou bóia de correr|Recolha lenta junto às pedras|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma|15|Boa
Dourada|Mai-Nov|Manhã / fim da tarde|Maré a subir|Caranguejo, mexilhão, lula|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Cavala|Mai-Out|Amanhecer / fim da tarde|Maré a subir|Sardinha|Sabiki, colher|Artificial / natural|Spinning / corrico ligeiro|Recolha rápida à superfície / meia-água|20|Média a boa
Carapau|Mai-Out|Fim da tarde / noite|Maré a subir|Camarão pequeno, sardinha|Sabiki, micro-vinil|Artificial / natural|Spinning ultraligeiro ou bóia|Recolha com pequenos toques a meia-água|15|Média a boa
Faneca|Out-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, minhoca-da-lama, sardinha|-|Natural|Pesca ao fundo com chumbo|Pescar junto ao fundo perto das pedras|17|Média a boa
# Mar / praia | Praia da Barra / Costa Nova (Ílhavo)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, camarão, caranguejo|Minnow, vinil, passeante|Natural / artificial|Spinning ou bóia de correr|Recolha lenta junto às pedras|36|Boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, amêijoa, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média a boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting|Pescar perto das pedras/esporões|15|Média a boa
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
# Mar / praia | Praia da Vagueira / Molhes (Vagos)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos molhes|36|Média a boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting ou bóia|Pescar perto dos esporões e espuma|15|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
# Mar / praia | Praia do Areão (Vagos)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos fundões e canais|36|Boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média a boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting|Pescar nas zonas de espuma e valas|15|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
# Doce / lagoa | Pateira de Fermentelos (Águeda / Oliveira do Bairro)
Carpa|Mai-Set|Manhã / fim da tarde|Águas calmas / vegetação|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Engodar ligeiramente junto às margens|-|Boa
Achigã|Mai-Out|Amanhecer / entardecer|Junto a nenúfares e juncos|Minhoca-da-terra|Vinil (senko/grub), crankbait, spinnerbait, popper|Natural / artificial|Spinning ligeiro|Toques curtos e pausas junto à vegetação (defeso primaveril até 14 mai)|20|Boa
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Zonas de ligação aos rios|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco parado no fundo|20|Média
# Doce / rio | Ponte de Requeixo - Rio Vouga (Aveiro)
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente suave a moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco junto ao fundo em remansos|20|Média a boa
Carpa|Mai-Set|Manhã / fim da tarde|Águas calmas / remanso|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Isco parado junto às margens|-|Média a boa
# Doce / rio | Rio Vouga - Macinhata do Vouga / Carvoeiro (Águeda) [Aviso: Requer Licença Especial Diária na Concessão de Pesca do Rio Vouga]
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente suave a moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco junto ao fundo em remansos|20|Média a boa
Carpa|Mai-Set|Manhã / fim da tarde|Águas calmas / remanso|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Isco parado junto às margens|-|Média a boa
# Doce / rio | Poço de Santiago - Rio Vouga (Sever do Vouga) [Aviso: Verificar sinalização local de lotes de pesca sem morte]
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente suave a moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco parado nos poços fundos|20|Média a boa
Truta-fário|Mar-Jul|Amanhecer / entardecer|Corrente oxigenada|Minhoca-da-terra|Colher rotativa, pequeno minnow|Natural / artificial|Spinning ultraligeiro ou bóia|Lançar a montante e recolher com a corrente (defeso a partir de ago)|20|Média
Escalo-do-norte|Abr-Set|Durante o dia / fim da tarde|Corrente suave a moderada|Asticot, pão, gafanhoto|Pequena colher|Natural / artificial|Bóia ligeira ou spinning|Deriva natural à superfície / meia-água|12|Média a boa
# Doce / albufeira | Albufeira de Ribeiradio / Ermida (Sever do Vouga) [Aviso: Requer Licença Especial Diária na ZPL de Ribeiradio-Ermida]
Carpa|Mai-Set|Manhã / fim da tarde|Águas paradas / enseadas|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Engodar ligeiramente junto às margens|-|Boa
Achigã|Mai-Out|Amanhecer / entardecer|Junto a estruturas e margens|Minhoca-da-terra|Vinil (senko/grub), crankbait, spinnerbait, popper|Natural / artificial|Spinning ligeiro|Toques curtos e pausas junto às margens (defeso primaveril até 14 mai)|20|Boa
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Zonas de entrada de água|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco parado no fundo|20|Média a boa
# Doce / rio | Rio Caima - Telhadela (Albergaria-a-Velha) [Aviso: Verificar sinalização local de troços de pesca sem morte]
Truta-fário|Mar-Jul|Amanhecer / entardecer|Corrente oxigenada|Minhoca-da-terra|Colher rotativa, pequeno minnow|Natural / artificial|Spinning ultraligeiro ou bóia|Lançar a montante e recolher com a corrente (defeso a partir de ago)|20|Média
Escalo-do-norte|Abr-Set|Durante o dia / fim da tarde|Corrente suave a moderada|Asticot, pão, gafanhoto|Pequena colher|Natural / artificial|Bóia ligeira ou spinning|Deriva natural à superfície / meia-água|12|Média a boa
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente suave a moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco junto ao fundo nos poços|20|Média
# Doce / rio | Rio Águeda - Ponte de Requeixo / Óis da Ribeira (Águeda)
Carpa|Mai-Set|Manhã / fim da tarde|Águas calmas / remanso|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Isco parado junto às margens|-|Média a boa
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente suave a moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco junto ao fundo em remansos|20|Média
Achigã|Mai-Out|Amanhecer / entardecer|Águas calmas / vegetação|Minhoca-da-terra|Vinil (senko/grub), crankbait, spinnerbait, popper|Natural / artificial|Spinning ligeiro|Recolha lenta com pausas junto às margens (proibida devolução em rio)|-|Média
`,
  coimbra: `
# Mar / praia | Praia do Seixo / Palheiros de Mira (Mira)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos fundões e canais|36|Boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
# Mar / praia | Praia de Mira / Paredão do Poço da Cruz (Mira)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos fundões e esporões|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting ou bóia|Pescar perto dos esporões e espuma|15|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir|Minhoca-da-lama, lula, camarão|-|Natural|Surfcasting|Fundo, com pequenas deslocações|24|Média
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
# Mar / praia | Praia da Tocha (Cantanhede)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos canais|36|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, amêijoa, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média
# Mar / praia | Praia de Quiaios / Cabo Mondego (Figueira da Foz)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, casulo, camarão|Minnow, vinil, passeante|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto às lajes e rebentação|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma junto às pedras|15|Boa
Safio|Out-Mar|Noite|Maré parada ou corrente moderada|Sardinha, cavala, lula|-|Natural|Pesca ao fundo com chumbo|Isco grande e parado junto às pedras|58|Média
# Mar / praia | Praia de Buarcos / Tamargueira (Figueira da Foz)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, casulo, camarão|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto às lajes e fundões|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting ou bóia|Pescar nas zonas de espuma junto às pedras|15|Boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média a boa
# Mar / barra | Molhe Norte da Barra / Buarcos (Figueira da Foz) [Aviso: Interdito quando a barra estiver condicionada ou fechada]
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Sardinha, camarão|Minnow, vinil, passeante|Natural / artificial|Spinning ou bóia de correr|Recolha lenta junto às pedras|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar junto às pedras e zonas de espuma|15|Boa
Dourada|Mai-Nov|Manhã / fim da tarde|Maré a subir|Caranguejo, mexilhão, lula|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Cavala|Mai-Out|Amanhecer / fim da tarde|Maré a subir|Sardinha|Sabiki, colher|Artificial / natural|Spinning / corrico ligeiro|Recolha rápida à superfície / meia-água|20|Boa
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Média a boa
Safio|Out-Mar|Noite|Maré parada ou corrente moderada|Sardinha, cavala, lula|-|Natural|Pesca ao fundo com chumbo|Isco grande e parado junto às pedras|58|Média
# Mar / barra | Molhe Sul / Cabedelo (Figueira da Foz) [Aviso: Interdito quando a barra estiver condicionada ou fechada]
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou a vazar|Sardinha, camarão, casulo|Minnow, vinil|Natural / artificial|Spinning ou surfcasting|Recolha lenta junto ao molhe e canais|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Pesca à bóia ou ao fundo|Pescar nas zonas de espuma|15|Média a boa
Dourada|Mai-Nov|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Linguado|Out-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Junto ao substrato, com pequenas deslocações|24|Média
Safio|Out-Mar|Noite|Maré parada ou corrente moderada|Sardinha, cavala, lula|-|Natural|Pesca ao fundo com chumbo|Isco grande e parado junto às pedras|58|Média
# Mar / praia | Praia da Costa de Lavos / Hospital (Figueira da Foz)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos fundões e canais|36|Boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média a boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting ou bóia|Pescar nas zonas de espuma e valas|15|Média a boa
Baila|Out-Mar|Amanhecer / noite|Maré a subir|Casulo, minhoca-da-lama, camarão|-|Natural|Surfcasting|Fundo, com pequenas pausas|20|Média a boa
# Mar / praia | Praia da Leirosa / Costa de Lavos (Figueira da Foz)
Robalo|Out-Dez e Mar-Abr|Amanhecer / noite|Maré a subir ou mudança de maré|Casulo, minhoca-da-lama, sardinha|Minnow, vinil|Natural / artificial|Surfcasting ou spinning|Recolha lenta junto aos esporões e canais|36|Boa
Sargo-legítimo|Mai-Nov|Amanhecer / noite|Mar mexido, com espuma|Camarão, mexilhão, caranguejo|-|Natural|Surfcasting ou bóia|Pescar nas zonas de espuma perto dos esporões|15|Média a boa
Dourada|Mai-Nov|Fim da tarde / noite|Maré a subir|Caranguejo, berbigão, lula|-|Natural|Surfcasting|Isco parado no fundo|19|Média a boa
Corvina|Mai-Out|Fim da tarde / noite|Maré a subir|Sardinha, choco, caranguejo|Vinil pesado, minnow|Natural / artificial|Surfcasting|Isco grande parado nos fundões|42|Média
# Salobra | Cais da Gala / Estuário do Mondego (Figueira da Foz) [Aviso: Valas/pistas concessionadas adjacentes exigem Licença Especial]
Robalo|Out-Dez e Mar-Abr|Amanhecer / entardecer|Maré a subir ou a descer|Camarão, sardinha, minhoca-da-lama|Vinil, minnow|Natural / artificial|Spinning ou pesca ao fundo|Recolha lenta junto às margens|36|Média a boa
Dourada|Abr-Out|Manhã / fim da tarde|Maré a subir|Caranguejo, berbigão|-|Natural|Pesca ao fundo com chumbo|Isco parado no fundo|19|Média a boa
Tainha|Mai-Out|Durante o dia|Corrente moderada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|20|Média
Linguado|Nov-Mar|Fim da tarde / noite|Maré a subir ou a descer|Minhoca-da-lama, lula, camarão|-|Natural|Pesca ao fundo com chumbo|Manter o isco junto ao fundo|24|Média
Choco|Out-Abr|Fim da tarde / noite|Maré parada ou início de enchente|-|Palhaço (toneira)|Artificial|Eging / pesca ao fundo|Toques lentos junto ao fundo|10|Média
Besugo / Alcorraz|Set-Mar|Fim da tarde / noite|Maré a subir ou parada|Camarão, berbigão, minhoca-da-lama|-|Natural|Pesca ao fundo com chumbo|Isco pequeno junto ao fundo (18 cm besugo / 14 cm alcorraz)|18|Média a boa
# Doce / lagoa | Lagoa de Mira / Lagoa dos Cedros (Mira)
Carpa|Mai-Set|Manhã / fim da tarde|Águas paradas / lentas|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Engodar ligeiramente e deixar pousar|-|Boa
Achigã|Mai-Out|Amanhecer / entardecer|Junto a nenúfares e margens|Minhoca-da-terra|Vinil (senko/grub), crankbait, spinnerbait, popper|Natural / artificial|Spinning ligeiro|Toques curtos e pausas junto à vegetação (defeso primaveril até 14 mai)|20|Boa
# Doce / rio | Rio Mondego - Montemor-o-Velho (Montemor-o-Velho) [Aviso: Valas e pistas concessionadas exigem Licença Especial]
Carpa|Mai-Set|Manhã / fim da tarde|Águas calmas / corrente fraca|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Isco parado junto às margens|-|Boa
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente suave a moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco junto ao fundo nos remansos|20|Média a boa
Tainha|Mai-Out|Durante o dia|Maré a subir ou parada|Pão, massa, larvas de mosca|-|Natural|Pesca à bóia|Engodar pouco e deixar derivar|28|Média
# Doce / rio | Rio Mondego - Açude-Ponte (Coimbra)
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco junto ao fundo nos remansos|20|Boa
Carpa|Mai-Set|Manhã / fim da tarde|Águas calmas / remanso|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Isco parado junto às margens|-|Boa
Achigã|Mai-Out|Amanhecer / entardecer|Águas calmas / estruturas|Minhoca-da-terra|Vinil (senko/grub), crankbait, spinnerbait, popper|Natural / artificial|Spinning ligeiro|Recolha lenta com pausas junto às margens (proibida devolução em rio)|-|Média
# Doce / rio | Rio Mondego - Penacova / Livraria do Mondego (Penacova) [Aviso: Requer Licença Especial Diária na Concessão de Penacova]
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Corrente moderada|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco parado nos poços fundos|20|Boa
Truta-fário|Mar-Jul|Amanhecer / entardecer|Corrente oxigenada|Minhoca-da-terra|Colher rotativa, pequeno minnow|Natural / artificial|Spinning ultraligeiro ou bóia|Lançar a montante e recolher com a corrente (defeso a partir de ago)|20|Média
Escalo-do-norte|Abr-Set|Durante o dia / fim da tarde|Corrente suave a moderada|Asticot, pão, gafanhoto|Pequena colher|Natural / artificial|Bóia ligeira ou spinning|Deriva natural à superfície / meia-água|12|Boa
# Doce / albufeira | Albufeira da Aguieira (Penacova / Mortágua)
Achigã|Mai-Out|Amanhecer / entardecer|Junto a margens recortadas e árvores submersas|Minhoca-da-terra|Vinil (senko/grub), crankbait, spinnerbait, popper|Natural / artificial|Spinning ligeiro|Toques curtos e pausas junto às estruturas (defeso primaveril até 14 mai)|20|Boa
Carpa|Mai-Set|Manhã / fim da tarde|Águas paradas / enseadas|Milho, massa, boilies, minhoca-da-terra|-|Natural|Pesca ao fundo ou bóia|Engodar ligeiramente e deixar pousar|-|Boa
Barbo-comum|Abr-Out|Amanhecer / fim da tarde|Zonas de entrada de água|Minhoca-da-terra, milho, asticot|-|Natural|Pesca ao fundo ou bóia|Isco parado no fundo|20|Média a boa
`,
};
