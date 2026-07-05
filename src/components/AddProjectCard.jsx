import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

const EMPTY = {
  title: '',
  category: '',
  description: '',
  tech: '',
  status: 'Active',
  repoUrl: '',
  liveUrl: '',
  image: '',
};

/**
 * A "+ Add Project" tile that opens a modal form.
 * New projects are appended to the grid via onAdd
 * and persisted to localStorage by the parent.
 */
export default function AddProjectCard({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);

  function handleChange(e) {
    setForm((f) => ({
      ...f,
      [e.target.name]: e.target.value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim()) return;

    onAdd({
      id: `custom-${Date.now()}`,

      title: form.title.trim(),

      category: form.category.trim() || 'Project',

      year: String(new Date().getFullYear()),

      description: form.description.trim(),

      tech: form.tech
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),

      status: form.status,

      mockup: null,

      // Project image from public/projects folder
      image: form.image.trim(),

      repoUrl: form.repoUrl.trim() || '#',

      liveUrl: form.liveUrl.trim() || null,
    });

    setForm(EMPTY);
    setOpen(false);
  }

  return (
    <>
      {/* ADD PROJECT CARD */}

      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{
          once: true,
          margin: '-60px',
        }}
        transition={{
          duration: 0.5,
        }}
        className="
          group
          flex
          min-h-[420px]
          flex-col
          items-center
          justify-center
          gap-3
          rounded-[26px]
          border
          border-dashed
          border-white/15
          bg-white/[0.015]
          p-6
          text-center
          transition-colors
          duration-300
          hover:border-rust/40
          hover:bg-white/[0.03]
        "
      >
        <span
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-white/15
            text-ivory/50
            transition-all
            duration-300
            group-hover:-rotate-90
            group-hover:border-rust/50
            group-hover:text-rust
          "
        >
          <Plus size={18} />
        </span>

        <p className="font-body text-sm font-semibold text-ivory/70">
          Building Something New&hellip;
        </p>

        <p className="max-w-[220px] font-body text-xs text-ivory/40">
          More projects are always in the works. Click to add the next one —
          no code changes needed.
        </p>
      </motion.button>

      {/* MODAL */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-ink-950/80
              p-6
              backdrop-blur-sm
            "
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 16,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 16,
                scale: 0.98,
              }}
              transition={{
                duration: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={(e) => e.stopPropagation()}
              className="
                max-h-[88vh]
                w-full
                max-w-lg
                overflow-y-auto
                rounded-2xl
                border
                border-white/10
                bg-ink-900
                p-6
              "
            >
              {/* MODAL HEADER */}

              <div className="mb-5 flex items-center justify-between">
                <p className="font-display text-lg font-semibold text-ivory">
                  New Project
                </p>

                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="
                    text-ivory/40
                    transition-colors
                    hover:text-ivory
                  "
                >
                  <X size={18} />
                </button>
              </div>

              {/* FORM */}

              <form
                onSubmit={handleSubmit}
                className="space-y-3.5"
              >
                {/* TITLE */}

                <Field
                  label="Title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />

                {/* CATEGORY */}

                <Field
                  label="Category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="e.g. Full Stack"
                />

                {/* DESCRIPTION */}

                <Field
                  label="Description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  textarea
                />

                {/* PROJECT IMAGE */}

                <Field
                  label="Project Image Path"
                  name="image"
                  value={form.image}
                  onChange={handleChange}
                  placeholder="/projects/contract-analysis-system.jpg"
                />

                {/* TECH STACK */}

                <Field
                  label="Tech Stack (comma separated)"
                  name="tech"
                  value={form.tech}
                  onChange={handleChange}
                  placeholder="React, Node.js, MongoDB"
                />

                {/* GITHUB */}

                <Field
                  label="GitHub URL"
                  name="repoUrl"
                  value={form.repoUrl}
                  onChange={handleChange}
                  placeholder="Paste GitHub repository URL"
                />

                {/* LIVE DEMO */}

                <Field
                  label="Live Demo URL (optional)"
                  name="liveUrl"
                  value={form.liveUrl}
                  onChange={handleChange}
                  placeholder="Paste deployment URL"
                />

                {/* STATUS */}

                <label className="block">
                  <span
                    className="
                      mb-1.5
                      block
                      font-mono
                      text-[11px]
                      uppercase
                      tracking-wideish
                      text-ivory/40
                    "
                  >
                    Status
                  </span>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="
                      w-full
                      rounded-lg
                      border
                      border-white/10
                      bg-white/[0.02]
                      px-3.5
                      py-2.5
                      font-body
                      text-sm
                      text-ivory
                      outline-none
                      focus:border-rust/60
                    "
                  >
                    <option>Active</option>

                    <option>Completed</option>

                    <option>Research</option>
                  </select>
                </label>

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="
                    mt-2
                    w-full
                    rounded-full
                    bg-rust
                    px-5
                    py-2.5
                    font-body
                    text-sm
                    font-semibold
                    text-ink-950
                    transition-transform
                    hover:-translate-y-0.5
                  "
                >
                  Add to Projects
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


/* --------------------------------------------------
   REUSABLE FORM FIELD
-------------------------------------------------- */

function Field({
  label,
  name,
  value,
  onChange,
  textarea,
  required,
  placeholder,
}) {
  const Tag = textarea ? 'textarea' : 'input';

  return (
    <label className="block">
      <span
        className="
          mb-1.5
          block
          font-mono
          text-[11px]
          uppercase
          tracking-wideish
          text-ivory/40
        "
      >
        {label}
      </span>

      <Tag
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        rows={textarea ? 3 : undefined}
        className="
          w-full
          resize-none
          rounded-lg
          border
          border-white/10
          bg-white/[0.02]
          px-3.5
          py-2.5
          font-body
          text-sm
          text-ivory
          outline-none
          transition-colors
          placeholder:text-ivory/25
          focus:border-rust/60
        "
      />
    </label>
  );
}