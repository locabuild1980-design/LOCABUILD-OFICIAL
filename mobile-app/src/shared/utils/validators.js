/**
 * LocaBuild Utility Validators
 */

/**
 * Valida se um e-mail é válido e contém .com
 * @param {string} email 
 */
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) && email.toLowerCase().includes('.com');
};

/**
 * Valida CPF (Apenas 11 dígitos numéricos)
 * @param {string} cpf 
 */
export const validateCPF = (cpf) => {
  const cleanCPF = cpf.replace(/\D/g, '');
  return cleanCPF.length === 11;
};

/**
 * Valida Telefone (11 dígitos: DDD + 9 + Número)
 * @param {string} phone 
 */
export const validatePhone = (phone) => {
  const cleanPhone = phone.replace(/\D/g, '');
  return cleanPhone.length === 11;
};

/**
 * Calcula idade e verifica se é maior de 18
 * @param {string} birthDate DD/MM/AAAA 
 */
export const isAdult = (birthDate) => {
  if (!birthDate || birthDate.length < 10) return false;
  
  const parts = birthDate.split('/');
  if (parts.length !== 3) return false;
  
  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const year = parseInt(parts[2], 10);
  
  const birth = new Date(year, month, day);
  const now = new Date();
  
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) {
    age--;
  }
  
  return age >= 18;
};

/**
 * Máscara para CPF (000.000.000-00)
 */
export const maskCPF = (value) => {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})/, '$1-$2')
    .replace(/(-\d{2})\d+?$/, '$1');
};

/**
 * Máscara para Telefone ((00) 00000-0000)
 */
export const maskPhone = (value) => {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .replace(/(-\d{4})\d+?$/, '$1');
};

/**
 * Máscara para Data (DD/MM/AAAA)
 */
export const maskDate = (value) => {
  return value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{4})\d+?$/, '$1');
};
