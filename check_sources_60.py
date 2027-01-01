"""Recheck the published spreadsheets for Nekologia O04 and O05.

Requires Python 3.10+ and openpyxl. Pass the two original XLSX files in order:
  python3 check_sources_60.py mmc3.xlsx 41467_2023_42766_MOESM4_ESM.xlsx

Han et al. Table S1: https://pmc-oa-opendata.s3.amazonaws.com/PMC12926185.1/mmc3.xlsx
Lepczyk et al. source data: https://static-content.springer.com/esm/art%3A10.1038%2Fs41467-023-42766-6/MediaObjects/41467_2023_42766_MOESM4_ESM.xlsx

These checks summarize existing classifications and figures. They do not
reclassify DNA, recalibrate dates, identify the bone used for FS15, resolve
species synonyms or recount individual UK returns. No data are downloaded.
"""
from collections import Counter
from hashlib import sha256
from io import BytesIO
from pathlib import Path
import sys

from openpyxl import load_workbook


def check(value, expected):
    if value != expected:
        raise ValueError(f"Check failed: {value!r} differs from {expected!r}")


def workbook(path, digest):
    data = Path(path).read_bytes()
    check(sha256(data).hexdigest(), digest)
    return load_workbook(BytesIO(data), read_only=True, data_only=True)


def specimens(path):
    book = workbook(path, "c4b042517528c3e4f99e40aca6df9713acb7e55f3cf5b3eca299b92908b55505")
    rows = list(book["A"].values)
    header = rows[2]
    sample = {row[0]: dict(zip(header, row)) for row in rows[3:] if str(row[0]).startswith("FS")}
    check(len(sample), 22)
    check(len({x["Site"] for x in sample.values()}), 14)
    species = Counter(row["Species"] for row in sample.values())
    check(species, {"Felis catus": 14, "Prionailurus bengalensis": 7, "Felis ornata": 1})
    check(sum(isinstance(row["Mean_depth (Nuc)X"], (float, int)) for row in sample.values()), 7)
    check(sample["FS15"]["Site"], "Quanhucun")
    check(sample["FS12"]["Site"], "Tongwan City")
    print("Table S1A labels (FS7 remains ambiguous in the text):", dict(species))
    for key in ("FS12", "FS15", "FS19"):
        print(key, sample[key]["Species"], sample[key]["Age*"])
    print("Use Table S2 for direct radiocarbon intervals, including both intervals for FS12.")
    book.close()


def diet(path):
    book = workbook(path, "07b45c3e1513143c7bf12678fac99ede84c67ab800e706c2d48ca9a2f3fb50d9")
    check(tuple(list(book["Fig1B - SpAccCurve"].values)[-1][:2]), (533, 2084))
    classes = {row[0]: row[1] for row in list(book["Fig2A - SppByClass_donut"].values)[1:]}
    check(sum(classes.values()), 2084)
    check(classes["Birds"], 981)
    check(max(classes, key=classes.get), "Birds")
    names = {}
    for name, mass, group, dataset in book["Fig4 - BodyMassData"].values:
        if dataset != "Sampledata":
            continue
        if not name or name in names:
            raise ValueError("Expected one record per scientific name in the body mass sample")
        names[name] = group
    counts = Counter(names.values())
    check(counts, {"Birds": 906, "Reptiles": 422, "Mammals": 396, "Amphibians": 42})
    check(len(names), 1766)
    print("Figure 2A:", classes, "Figure 4 (subset):", dict(counts))
    book.close()


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    specimens(sys.argv[1])
    diet(sys.argv[2])

