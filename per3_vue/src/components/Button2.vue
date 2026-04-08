 <template>
  <button @click="handleKlik">{{ teks }}</button>
</template>

<script>
export default {
  name: 'ButtonComponent2',
  data() {
    return {
      teks: 'Klik Saya'
    };
  },
  methods: {
    handleKlik() {
      this.teks = this.teks === 'Klik Saya' ? 'Sudah Diklik!' : 'Klik Saya';
    }
  }
}
</script>

<style scoped>
button {
  padding: 8px 16px;
  cursor: pointer;
  font-size: 16px;
}
</style>
