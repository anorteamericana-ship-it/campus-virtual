import fs from 'node:fs';

const base = fs.readFileSync('src/teacher_cs21a.jsx', 'utf8');
const viewer = fs.readFileSync('src/teacher_cs21a_docs_viewer.jsx', 'utf8');
const contract = JSON.parse(fs.readFileSync('security/teacher_material_access_contract_v1.json', 'utf8'));

function must(ok, label) {
  if (!ok) throw new Error(`CS21A185 FAIL: ${label}`);
}

must(viewer.includes("u.rol !== 'teacher'"), 'teacher-only viewer wrapper remains explicit');
must(viewer.includes('drive.google.com/file/d/') || viewer.includes('drive.google.com/drive/folders/'), 'direct Drive material URLs remain detectable blocker');
must(base.includes('drive.google.com/drive/folders/'), 'teacher base still contains direct Drive folders as documented blocker');
// R54: los 128 planeamientos docentes salen del servidor con la sesión; la web pública no trae sus enlaces.
const plans = fs.readFileSync('src/teacher_cs21a_planeamiento_grouped.jsx', 'utf8');
must(plans.includes("'descargarPlaneamientoDocenteR54'") && plans.includes('window.getSessionToken'), 'lesson plans use the teacher session');
must(!/drive\.google\.com|'1[\w-]{32}'/.test(plans), 'lesson plans carry no Drive links or IDs');
must(!fs.existsSync('src/teacher_cs21a_planeamiento32.jsx'), 'old public lesson plan list removed');
must(contract.lesson_plans_private_delivery?.endpoint === 'descargarPlaneamientoDocenteR54', 'lesson plan delivery documented');
// R55: el docente no ve botones ni carpetas que no le abren; Audios usa el visor de Libros.
const books = fs.readFileSync('src/book_unit_starts_cs21a60.jsx', 'utf8');
const olderBooks = fs.readFileSync('src/teacher_cs21a_order_fix.jsx', 'utf8');
const bookGuard = fs.readFileSync('src/teacher_books_unit_guard_cs21a134.js', 'utf8');
must(books.includes("const canRefreshDrive = storedRole === 'admin' || storedRole === 'superadmin';") && books.includes('{!studentMode && canRefreshDrive && <><button') && books.split('Abrir PDF').length === 2, 'book PDF buttons are admin only');
must(!/Abrir PDF|Descargar PDF|Imágenes Drive/.test(olderBooks) && olderBooks.includes('window.__AN_BOOK_RESOURCES_COMPONENT__'), 'older teacher viewer hands over to the current one');
must(!viewer.includes('1GR4mLaR5wVpoFJ78P8j5KS') && viewer.includes("['libros', 'biblioteca', 'audios'].includes(screen)"), 'teacher documents list no longer embeds the private folder');
must(books.includes("screen === 'libros' || screen === 'audios'") && bookGuard.includes("screen === 'audios'"), 'Audio opens the book viewer');
must(contract.classification === 'SEC-005', 'contract classification');
must(contract.current_frontend.drive_ids_embedded_in_public_bundle === true, 'public-bundle exposure documented');
must(contract.drive_acl_evidence.root_folders_expected === 12, '12 teacher root folders expected');
must(contract.drive_acl_evidence.root_folders_verified === 12, '12 teacher root folders verified');
must(contract.drive_acl_evidence.root_folders_anyone_reader === 12, 'all 12 teacher root folders anyone-reader');
must(contract.drive_acl_evidence.all_root_folders_anyone_reader === true, 'complete root-folder public-link pattern documented');
must(contract.drive_acl_evidence.lesson_files_verified >= 1, 'at least one real lesson file verified');
must(contract.drive_acl_evidence.lesson_files_anyone_reader >= 1, 'real lesson file anyone-reader verified');
must(contract.drive_acl_evidence.all_verified_resources_allow_file_discovery === false, 'link-only discovery state documented');
must(contract.drive_acl_evidence.acl_changed_by_this_cut === false, 'no ACL mutation claim');
must(contract.target_contract.endpoint_names_resolved === false, 'backend endpoint names remain unresolved until snapshot');
must(contract.release_claim === 'NOT_FIXED_PRIVATE_DELIVERY_PENDING', 'no false fixed claim');
must(base.includes('teacherMaterialSafeUserError'), 'safe teacher material/user error helper present');
must(base.includes("'No se pudo cargar el resumen docente. Intentá de nuevo.'"), 'stable teacher-facing attendance fallback present');
must(!base.includes("setState(s=>({ ...s, loading:false, error:e?.message || String(e) }))"), 'raw attendance error no longer rendered');

console.log('CS21A185 TEACHER MATERIAL ACCESS: PASS');
console.log('TEACHER_UI_ROLE_GATE=PASS');
console.log('TEACHER_ROOT_ACL_12_OF_12=ANYONE_READER');
console.log('REAL_LESSON_FILE_ACL=ANYONE_READER');
console.log('PUBLIC_DRIVE_ACL=DOCUMENTED_P1_NOT_REMOVED');
console.log('SAFE_TEACHER_ATTENDANCE_ERRORS=PASS');
console.log('PRIVATE_DELIVERY=BLOCKED_UNTIL_FRESH_BACKEND_SNAPSHOT');
