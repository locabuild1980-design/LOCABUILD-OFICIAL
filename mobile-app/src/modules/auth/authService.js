import { auth, db } from './firebaseConfig';
import { 
  createUserWithEmailAndPassword, 
  sendEmailVerification 
} from 'firebase/auth';
import { doc, setDoc, addDoc, collection, serverTimestamp } from 'firebase/firestore';

/**
 * Cadastra um novo usuário com perfis flexíveis
 * @param {Object} dados - Objeto com nome, cpf, telefone, nascimento, email, senha
 */
export const cadastrarNovoUsuario = async (dados) => {
  try {
    // 1. Cria o Login (E-mail e Senha)
    const userCredential = await createUserWithEmailAndPassword(auth, dados.email, dados.senha);
    const uid = userCredential.user.uid;

    // 2. Organiza o Banco de Dados (Firestore) com os perfis flexíveis
    await setDoc(doc(db, 'users', uid), {
      pessoal: {
        nome: dados.nome,
        cpf: dados.cpf,
        telefone: dados.telefone,
        nascimento: dados.nascimento,
      },
      seguranca: {
        email: dados.email,
        emailConfirmado: false,
        contaAtiva: true,
        // Inicialmente, todo usuário é um Locatário (pode alugar)
        perfis_ativos: {
          locatario: true,
          locador: dados.isLocador || false,
          parceiro: dados.isParceiro || false
        },
        statusVerificacao: "pendente",
      },
      metadados: {
        criadoEm: new Date().toISOString(),
        ultimoAcesso: new Date().toISOString(),
        versaoApp: '1.0.0'
      }
    });

    // 3. Dispara o e-mail de validação automática
    const user = userCredential.user;
    if (user) {
      await sendEmailVerification(user);
      console.log('[LOG] E-mail de verificação enviado para:', dados.email);
    }

    return { sucesso: true, uid };
  } catch (error) {
    console.error('[AUTH_SERVICE_ERROR]:', error);
    return { sucesso: false, erro: error.code || error.message };
  }
};

/**
 * Cadastra um novo equipamento no Firestore
 * @param {Object} dados - Objeto com os campos do equipamento
 */
export const createEquipment = async (dados) => {
  try {
    const docRef = await addDoc(collection(db, 'equipments'), {
      ...dados,
      metadata: {
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        status: 'active'
      }
    });
    return { sucesso: true, id: docRef.id };
  } catch (error) {
    console.error('[EQUIPMENT_SERVICE_ERROR]:', error);
    return { sucesso: false, erro: error.message };
  }
};
