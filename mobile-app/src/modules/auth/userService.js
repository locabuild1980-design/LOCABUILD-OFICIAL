import { doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebaseConfig';

/**
 * Ativa um novo perfil para o usuário (Locador ou Parceiro)
 * @param {string} uid - O ID do usuário no Firebase
 * @param {string} tipoPerfil - 'locador' ou 'parceiro'
 */
export const ativarNovoPerfil = async (uid, tipoPerfil) => {
  try {
    const userRef = doc(db, 'users', uid);
    
    const updateData = {
      [`seguranca.is${tipoPerfil.charAt(0).toUpperCase() + tipoPerfil.slice(1)}`]: true,
      'metadados.ultimoAcesso': new Date().toISOString()
    };

    // Caso seja parceiro, inicializa o status da CNH
    if (tipoPerfil === 'parceiro') {
      updateData['seguranca.cnhVerificada'] = 'pendente';
    }

    await updateDoc(userRef, updateData);
    console.log(`[LOG] Perfil ${tipoPerfil} ativado para o usuário ${uid}`);
    return { success: true };
  } catch (error) {
    console.error(`[ERROR] Falha ao ativar perfil ${tipoPerfil}:`, error);
    return { success: false, error: error.message };
  }
};
