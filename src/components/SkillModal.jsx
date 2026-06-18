"use client";
import Modal from "./Modal";

export default function SkillModal({ open, onClose, skill }) {
  if (!skill) return null;

  return (
    <Modal open={open} onClose={onClose} title={skill.title}>
      <div className="space-y-4">
        <p className="text-gray-700">{skill.desc}</p>
        {skill.points && (
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {skill.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[var(--brand-primary)] text-white"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
