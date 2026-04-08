 <template>
  <div class="halaman">
    <h1>Halaman Utama</h1>

    <!-- Komponen 1: Card -->
    <CardComponent
      judul="Card Pertama"
      deskripsi="Ini adalah deskripsi card pertama"
    />

    <!-- Komponen 2: Button Toggle -->
    <ButtonComponent2 />

    <!-- Komponen 3: Interaksi State -->
    <div class="pesan-box">
      <p>Pesan: {{ pesanAktif }}</p>
      <button @click="kirimPesan">Kirim Pesan</button>
      <button @click="resetPesan">Reset</button>
    </div>
  </div>
</template>

<script>
import CardComponent from '../components/CardComponent.vue';
import ButtonComponent2 from '../components/ButtonComponent2.vue';

export default {
  name: 'HalamanUtama',
  components: {
    CardComponent,
    ButtonComponent2
  },
  data() {
    return {
      pesanAktif: 'Belum ada pesan'
    };
  },
  methods: {
    kirimPesan() {
      this.pesanAktif = 'Halo dari Komponen 3!';
    },
    resetPesan() {
      this.pesanAktif = 'Belum ada pesan';
    }
  }
}
</script>

<style scoped>
.halaman {
  padding: 20px;
}
.pesan-box {
  margin-top: 20px;
}
button {
  margin-right: 10px;
  padding: 8px 16px;
  cursor: pointer;
}
</style>
