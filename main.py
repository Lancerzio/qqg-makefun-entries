import json, math, os, statistics


def load(inp):
    d = json.loads(inp)
    t = d["timestamps"]
    v = d["values"]
    return t, v


def floor_split(v):
    """Return active flags: inactive floor readings sit in a tight low cluster."""
    n = len(v)
    if n < 4:
        return [True] * n
    s = sorted(math.log(x) for x in v)
    thr = math.log(2.5) + s[0]
    cut = None
    for i in range(2, max(3, int(0.4 * n))):
        g = s[i] - s[i - 1]
        if g >= math.log(2.5) and med(s[:i]) - s[0] <= math.log(3.0):
            if cut is None or g > s[cut] - s[cut - 1]:
                cut = i
    if cut is not None:
        thr = (s[cut - 1] + s[cut]) / 2.0
    mask = [math.log(x) >= thr for x in v]
    if sum(mask) < 6:
        return [True] * n
    return mask


def runs(mask):
    out = []
    start = None
    for i, m in enumerate(mask):
        if m and start is None:
            start = i
        elif not m and start is not None:
            out.append((start, i - 1))
            start = None
    if start is not None:
        out.append((start, len(mask) - 1))
    return out


def med(a):
    return statistics.median(a)


def smooth(y, k=3):
    n = len(y)
    h = k // 2
    return [med(y[max(0, i - h):min(n, i + h + 1)]) for i in range(n)]


def mad_sigma(d):
    if not d:
        return 0.0
    m = med(d)
    return 1.4826 * med([abs(x - m) for x in d])


def q(a, p):
    s = sorted(a)
    return s[min(len(s) - 1, int(p * (len(s) - 1) + 0.5))]


def solve(t, v):
    n = len(v)
    mask = floor_split(v)
    at = [t[i] for i in range(n) if mask[i]]
    ay = [math.log(v[i]) for i in range(n) if mask[i]]
    m = len(at)
    if m < 15:
        return "insufficient_data", None
    if at[-1] - at[0] < 14.0:
        return "insufficient_data", None
    y = smooth(ay, 3)
    sig = max(mad_sigma([ay[i + 1] - ay[i] for i in range(m - 1)]) / math.sqrt(2.0), 0.02)
    base = med(y[:min(6, m)])
    # shift statistic: median after a split against median before it
    w = max(6, min(15, m // 4))
    p = None
    best = 0.0
    for i in range(4, m - 3):
        d = med(y[i:i + w]) - med(y[max(0, i - w):i])
        if d > best:
            best = d
            p = i
    if p is None or best < max(0.18, 2.5 * sig):
        lv = [med(y[i:i + w]) for i in range(0, m - w + 1)]
        if max(lv) - base >= max(0.2, 3.0 * sig) and y[-1] >= max(y) - 0.15:
            return classify(t, v, y, at, base, w, m, 1)
        return "no_change", None
    # onset: the first reading from which the new level holds
    thr = base + max(0.30 * best, 0.18)
    onset = None
    for j in range(1, p + 1):
        if med(y[j:j + 5]) > thr and med(y[j:j + 20]) > base + 0.45 * best:
            onset = j
            break
    if onset is None:
        onset = p
    if onset < 1:
        onset = 1
    if len(y[:onset]) < 6 or at[onset - 1] - at[0] < 10.0:
        return "insufficient_data", None
    if m - onset < 7 or at[-1] - at[onset] < 14.0:
        return "insufficient_data", None
    if 2 <= m - onset <= 5:
        mid = (at[onset - 1] + at[onset]) / 2.0
        if at[-1] - mid < 7.0:
            return "insufficient_data", None
    return classify(t, v, y, at, base, w, m, onset)


def classify(t, v, y, at, base, w, m, onset):
    post = y[onset:]
    j = min(w, max(0, len(post) - 8))
    start = med(post[j:j + 8])
    tail = med(post[-min(8, len(post)):])
    lvl = [med(post[i:i + w]) for i in range(0, max(1, len(post) - w + 1))]
    peak = max(lvl) if lvl else max(post)
    pre_q = q(y[:onset], 0.75)
    amp = peak - pre_q
    if amp < 0.12:
        return "no_change", None
    if tail - pre_q < 0.45 * amp:
        return "spike_recovery", round(at[onset], 4)
    if tail - start > max(0.2, 3.0 * mad_sigma([y[i + 1] - y[i] for i in range(m - 1)])) and tail >= peak - 0.25 * amp:
        return "sustained_rise", round(at[onset], 4)
    return "step_stable", round(at[onset], 4)


def main():
    idir = os.environ.get("MAKEFUN_INPUT_DIR", "/input")
    odir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    for name in sorted(os.listdir(idir)):
        if not name.endswith(".in"):
            continue
        stem = name[:-3]
        with open(os.path.join(idir, name), "r", encoding="utf-8") as f:
            t, v = load(f.read())
        label, onset = solve(t, v)
        out = {"label": label, "onset_time": onset}
        with open(os.path.join(odir, stem + ".out"), "w", encoding="utf-8") as f:
            f.write(json.dumps(out))


if __name__ == "__main__":
    main()