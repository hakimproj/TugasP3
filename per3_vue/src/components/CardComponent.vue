 <template>
  <div class="card">
    <h2 class="judul">{{ judul }}</h2>
    <p class="deskripsi">{{ deskripsi }}</p>
  </div>
</template>

<script>
export default {
  name: 'CardComponent',
  props: {
    judul: {
      type: String,
      required: true
    },
    deskripsi: {
      type: String,
      required: true
    }
  }
}
</script>

<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  margin: 10px;
  width: 250px;
  box-shadow: 2px 2px 8px rgba(0,0,0,0.1);
}
.judul {
  font-size: 18px;
  font-weight: bold;
}
.deskripsi {
  font-size: 14px;
  color: #555;
}
</style>
