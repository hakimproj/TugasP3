<template>
 <div>
 <h1>Selamat Datang!</h1>
 <ButtonComponent />
 <CounterComponent />
 <h2>Ini Tombol yang bisa Berubah</h2>
 <Button2 />
 <h1>Contoh Props di Vue</h1>
 <CardComponent title="Artikel 1" description="Ini adalah
artikel pertama" />
 <CardComponent title="Artikel 2" description="Ini adalah
artikel kedua" />
<HalamanUtama />
 </div>
</template>


<script>
import HalamanUtama from './views/HalamanUtama.vue';
import Button2 from './components/Button2.vue';
import ButtonComponent from
"./components/ButtonComponent.vue";
import CounterComponent from
"./components/CounterComponent.vue";
import CardComponent from "./components/CardComponent.vue";

export default {
 components: {
 ButtonComponent,
 CounterComponent,
 CardComponent,
 Button2,
 HalamanUtama
 }
};
</script>