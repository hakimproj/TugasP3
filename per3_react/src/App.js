import React from "react";
import Button from "./components/Button";
import Counter from "./components/Counter";
import Card from "./components/Card";
import Button2 from './components/Button2';
import HalamanUtama from './pages/HalamanUtama';

function App() {
 return (
 <div>
 <h1>Selamat Datang!</h1>
 <Button />
 <Counter />
 <h2>Ini Tombol Yang Bisa Berubah</h2>
 <Button2 />
 <br/>
 <h1>Contoh Props di React</h1>
 <Card title="Artikel 1" description="Ini adalah artikel pertama" />
 <Card title="Artikel 2" description="Ini adalah artikel kedua" />
<HalamanUtama />
 </div>
 );
}
export default App;