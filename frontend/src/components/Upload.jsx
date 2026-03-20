import React, { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');

  const handleUpload = async (e) => {
    // Empêche le rechargement de la page si c'est un formulaire
    if (e) e.preventDefault(); 
    
    if (!file) {
      setStatus('Veuillez sélectionner un fichier.');
      return;
    }

    setStatus('Envoi en cours...');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://192.168.1.70:3000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Erreur serveur');

      const data = await response.json();
      setStatus(data.message || 'Terminé avec succès !');
    } catch (error) {
      console.error(error);
      setStatus('Erreur lors de l\'upload. Vérifiez que le backend est lancé.');
    }
  };

  return (
    <div style={{ 
      position: "absolute", 
      top: 80, 
      left: 10, 
      zIndex: 1000, 
      backgroundColor: "white", 
      padding: "15px",
      borderRadius: "8px",
      boxShadow: "0px 0px 10px rgba(0,0,0,0.2)"
    }}>
      <h3 style={{ marginTop: 0, fontSize: "14px" }}>Importer (GPKG ou SHP .zip)</h3>
      <input 
        type="file" 
        onChange={(e) => setFile(e.target.files[0])} 
        style={{ display: "block", marginBottom: "10px" }}
      />
      <button 
        onClick={handleUpload}
        style={{ cursor: "pointer", width: "100%" }}
      >
        Envoyer
      </button>
      {status && <p style={{ fontSize: "12px", color: "blue" }}>{status}</p>}
    </div>
  );
}

export default Upload;