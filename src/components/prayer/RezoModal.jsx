import Modal from '../ui/Modal';
import { REZOS } from '../../data/rezos';

/** The full text of one prayer (Padrenuestro, Avemaría, Gloria) in two voices, for whoever does not know it by heart. */
export default function RezoModal({ rezo, onClose }) {
    const { nombre, guia, todos } = REZOS[rezo];

    return (
        <Modal titulo={nombre} onClose={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border-t-8 border-christmas-gold p-6 md:p-8 max-h-[85vh] overflow-y-auto">
                <h3 className="text-2xl font-bold text-christmas-red serif mb-5 pr-10">{nombre}</h3>

                <p className="text-xs font-bold uppercase tracking-widest text-green-700 dark:text-green-400 mb-1">Quien guía</p>
                <p className="prayer-text mb-5">{guia}</p>

                <p className="text-xs font-bold uppercase tracking-widest text-red-800 dark:text-red-300 mb-1">Todos responden</p>
                <p className="prayer-text font-semibold mb-6">{todos}</p>

                <button
                    type="button"
                    onClick={onClose}
                    className="w-full bg-christmas-green hover:bg-green-900 text-white font-semibold py-3 rounded-full transition"
                >
                    Volver a la oración
                </button>
            </div>
        </Modal>
    );
}
