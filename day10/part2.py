import pandas as pd
import re
import pulp

def parse_buttons_to_column(button_set, column_length):
    """Convert a set of button indices to a binary column vector."""
    column = [0] * column_length
    for b in button_set:
        column[b] = 1
    return column

total_presses = 0

with open('day10/input.txt') as f:
    lines = f.read().strip().split('\n')
    for line in lines:
        buttons = re.findall(r'\((.*?)\)', line)

        unparsed_targets = re.findall(r'\{(.*?)\}', line)[0].split(',')
        targets = [int(t) for t in unparsed_targets]

        button_sets = []
        for bset in buttons:
            numbers = [int(x) for x in bset.split(',')]
            column = parse_buttons_to_column(numbers, len(targets))
            button_sets.append(column)

        A = pd.DataFrame(button_sets).T
        y = pd.Series(targets)

        prob = pulp.LpProblem("Buttons", pulp.LpMinimize)

        x_vars = [pulp.LpVariable(f"x{i}", lowBound=0, cat='Integer') for i in range(A.shape[1])]

        for row_idx in range(A.shape[0]):
            prob += (pulp.lpSum(A.iloc[row_idx, col_idx] * x_vars[col_idx] for col_idx in range(A.shape[1])) == y.iloc[row_idx])

        prob += pulp.lpSum(x_vars)

        prob.solve()

        x_int = [int(v.value()) for v in x_vars]
        total_presses += sum(x_int)

print("Total presses:", total_presses)
