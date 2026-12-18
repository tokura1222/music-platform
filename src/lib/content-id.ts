/**
 * IDs of content files (content/songs/<id>.json, content/movies/<id>.json).
 *
 * Allows the characters the admin UI already generates (ASCII letters, digits,
 * hyphen, underscore and Japanese kana/kanji). Dots and slashes are rejected so
 * an ID can never point outside its content folder.
 */
const CONTENT_ID_PATTERN =
    /^[A-Za-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf][A-Za-z0-9\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf_-]{0,199}$/;

export function isValidContentId(id: unknown): id is string {
    return typeof id === 'string' && CONTENT_ID_PATTERN.test(id);
}
