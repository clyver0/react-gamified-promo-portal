import Swal from 'sweetalert2';

export async function triggerSwal(
  title,
  text = '',
  icon = 'success',
  html = '',
  textButton = 'OK'
) {
  await Swal.fire({
    icon: icon,
    title: title,
    text: text,
    html: html,
    showCloseButton: true,
    confirmButtonColor: icon == 'success' ? '#007900' : '#BE0044',
    confirmButtonText: textButton,
    showConfirmButton: true,
  });

  return true;
}
