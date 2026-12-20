In Bootstrap, you can create 2 rows with 2 columns in each row using the .row and .col classes.

Bootstrap 5 example

HTMLWrap linesCopy code


<div class="container">
    <div class="row">
        <div class="col-md-6">
            <div class="p-3 bg-primary text-white">Row 1 - Column 1</div>
        </div>
        <div class="col-md-6">
            <div class="p-3 bg-success text-white">Row 1 - Column 2</div>
        </div>
    </div>

    <div class="row mt-3">
        <div class="col-md-6">
            <div class="p-3 bg-warning">Row 2 - Column 1</div>
        </div>
        <div class="col-md-6">
            <div class="p-3 bg-danger text-white">Row 2 - Column 2</div>
        </div>
    </div>
</div>


Output layout

Row 1 - Col 1

Row 1 - Col 2

Row 2 - Col 1

Row 2 - Col 2

Explanation:

- .container – Main wrapper.
- .row – Creates a row.
- .col-md-6 – Creates two equal-width columns (50% each).
- .mt-3 – Adds top margin.

This layout displays two columns on medium and larger screens and stacks them on smaller screens.


In Bootstrap, mb stands for Margin Bottom (vertical spacing below an element), and md stands for Medium (a screen width breakpoint of 768px or wider).

1. mb (Margin Bottom)

Used to push elements below it further down so your rows or boxes don't touch.
• Syntax: mb-{size} (sizes range from 0 to 5, or auto).
• Example (mb-3): Adds 1rem (16px by default) of space below the element.

2. md (Medium Breakpoint)

Used to make layouts responsive across different screen sizes.
• Width: Targets screens 768px and wider (tablets in portrait mode, laptops, and desktops).
• Example (col-md-6): Makes the column take up half the width (6 of 12 columns) on tablets/desktops, while automatically stacking to full width (100%) on mobile phones (<768px).

Combined Example: mb-md-3

You can also combine them into a single class like mb-md-3, which applies a bottom margin only on medium screens and larger (leaving zero bottom margin on mobile).
If you're adjusting spacing or responsiveness, let me know:
• Your target devices (mobile-first, desktop-only, etc.)
• The specific elements you are trying to space out
I can give you the exact utility classes to use.
To create a 2-column, 2-row grid in Bootstrap (v5), use a .container with .row and .col-md-6 classes, or use the row-cols-2 utility on a single row. [1] (/goto?url=CAESaQHEIkXXptreSIBDyeOtRzhv8OKHkwFORoNAppsxxhmNvfkbGt0A1_jMNY5v_T2F-QSOUH9BguXL9-Kg2XJR47gV8IUoKJOzhRo6uI4bjRO04trgdGIaQBNZTNQutlpvyAkQvmHgL9hSsQ), [2] (/goto?url=CAEShAEBxCJF15hl-2l1KwmJgg1SGqlDmcrdysX3S4Z5d983lYrkx0NLt9Ggoy74Nt67N7NQiKj98JWD-M-szJ8GtAABbcf9ByeAuxWH5T5pF6efHEEpgbzUDXQcq4aW6KRhz-cHwn2vW4AF0YhQUCNShu9fhizlVDfHeuXViUAlcOmyQo-5AuI)

Option 1: Standard Two Rows (Best for Distinct Rows)

This approach explicitly separates the two rows, ensuring items stay aligned horizontally. On mobile screens (<768px), columns stack automatically. [1] (/goto?url=CAESaAHEIkXXVr42lplAsxSkRRHTNgslBOMld7s38IRGNNfRkqg_jYiQ7MFCj77dpbSzGoeMZVeK4RYk-ZoT2o3Xk4F14owqRxaVHy7z8PQMDOFM_PFdnRTMr-QE2rzVGcpuUmqPB46Fk6t-), [2] (/goto?url=CAESjQEBxCJF1zmqmkBKpEnvhMUCvb9NO5zUJkyljs0QGrTXTJjSGycRXjhpN7KI1Ugd99N86fGb2VrKrGZBMpUdvQ5I-QEKqSZRG2ihdrsAD6-N2cTUzg-vmy8maIdwBJM3wycDfSkMVGEqpImZ307cIMtranE_kh2hTnD4KbQosZjF3DQ-dL6rmQDpYI6MBbE)
html
<div class="container">
  <!-- Row 1 -->
  <div class="row mb-3">
    <div class="col-md-6">
      Row 1, Column 1
    </div>
    <div class="col-md-6">
      Row 1, Column 2
    </div>
  </div>

  <!-- Row 2 -->
  <div class="row">
    <div class="col-md-6">
      Row 2, Column 1
    </div>
    <div class="col-md-6">
      Row 2, Column 2
    </div>
  </div>
</div>
Use code with caution.

Option 2: Single Row with Auto-Wrapping (Best for Dynamic Cards)

If you are rendering items from a loop or database, use row-cols-1 row-cols-md-2. Bootstrap automatically wraps every two columns onto a new row. [1] (/goto?url=CAESYwHEIkXXe-jsfzRnzpY0O6O-pwilfN1Q9b3MBpX3N_N1BongrfLnfHfgyIW2lKVPNwT6q8a7TD0jbJwCydR3N_YTDQQDDD5sCscqa0ecLuTJup2EozMQiHAtqyIcaZmjk81BnA), [2] (/goto?url=CAEShAEBxCJF15hl-2l1KwmJgg1SGqlDmcrdysX3S4Z5d983lYrkx0NLt9Ggoy74Nt67N7NQiKj98JWD-M-szJ8GtAABbcf9ByeAuxWH5T5pF6efHEEpgbzUDXQcq4aW6KRhz-cHwn2vW4AF0YhQUCNShu9fhizlVDfHeuXViUAlcOmyQo-5AuI)
html
<div class="container">
  <div class="row row-cols-1 row-cols-md-2 g-3">
    <div class="col">Item 1 (Row 1, Col 1)</div>
    <div class="col">Item 2 (Row 1, Col 2)</div>
    <div class="col">Item 3 (Row 2, Col 1)</div>
    <div class="col">Item 4 (Row 2, Col 2)</div>
  </div>
</div>
Use code with caution.

Key Classes Used

• col-md-6. Splits the 12-column grid in half (6 + 6 = 12) on medium screens and larger.
• row-cols-md-2. Forces a maximum of 2 equal-width columns per row on medium screens and larger.
• g-3 / mb-3. Adds spacing (gutters/margins) between rows and columns so content doesn't touch. [1] (/goto?url=CAESaAHEIkXXVr42lplAsxSkRRHTNgslBOMld7s38IRGNNfRkqg_jYiQ7MFCj77dpbSzGoeMZVeK4RYk-ZoT2o3Xk4F14owqRxaVHy7z8PQMDOFM_PFdnRTMr-QE2rzVGcpuUmqPB46Fk6t-), [2] (/goto?url=CAESYwHEIkXXe-jsfzRnzpY0O6O-pwilfN1Q9b3MBpX3N_N1BongrfLnfHfgyIW2lKVPNwT6q8a7TD0jbJwCydR3N_YTDQQDDD5sCscqa0ecLuTJup2EozMQiHAtqyIcaZmjk81BnA)
If you need a variation, let me know:
• Column widths (e.g., an uneven 8/4 split instead of 6/6)
• Spanning rows (e.g., one tall column on the left spanning two stacked rows on the right)
• Bootstrap version (if you are using Bootstrap 3 or 4)
I can adjust the snippet to fit your exact layout.
<div class="container">
  <!-- Row 1 -->
  <div class="row mb-3">
    <div class="col-md-6">
      Row 1, Column 1
    </div>
    <div class="col-md-6">
      Row 1, Column 2
    </div>
  </div>

  <!-- Row 2 -->
  <div class="row">
    <div class="col-md-6">
      Row 2, Column 1
    </div>
    <div class="col-md-6">
      Row 2, Column 2
    </div>
  </div>
</div>
To set left and right margins on medium (md) screens and up in Bootstrap, use mx-md-{size} (both sides), ms-md-{size} (left), and me-md-{size} (right) in Bootstrap 5. [1] (/goto?url=CAESbAHEIkXXTrq5F5OJdgRC1tSPEMIxeU2vKScFlf-efktCmOpz_zgi66t_bthh0N-X737Bv4fms7YAAuszeEzNkPkmE5jzgQm4osqpngs5dTsJX7zNw5kdjXOjXL6gpC4wM309vbDeuzAOB36GZQ), [2] (/goto?url=CAESeAHEIkXXLL54CX9DBcWdu7VvAXHdBYWeEoqQ7rQqHIZFsK6tkfYh-NgCxndq7l6KYoTr41B7CDlpdeuvjt00DtcDiafZeO5Lx2GsBrNeTy9sIsDwjd_LsuQ4Ar787lRWqDe-kVNIMERD9GehpTH7TEiJ_6yz1ijCHA)

Bootstrap 5 (Current Standard)

Bootstrap 5 replaced left and right with start (s) and end (e) to support right-to-left (RTL) layouts: [1] (/goto?url=CAESeAHEIkXXLL54CX9DBcWdu7VvAXHdBYWeEoqQ7rQqHIZFsK6tkfYh-NgCxndq7l6KYoTr41B7CDlpdeuvjt00DtcDiafZeO5Lx2GsBrNeTy9sIsDwjd_LsuQ4Ar787lRWqDe-kVNIMERD9GehpTH7TEiJ_6yz1ijCHA), [2] (/goto?url=CAESbAHEIkXXTrq5F5OJdgRC1tSPEMIxeU2vKScFlf-efktCmOpz_zgi66t_bthh0N-X737Bv4fms7YAAuszeEzNkPkmE5jzgQm4osqpngs5dTsJX7zNw5kdjXOjXL6gpC4wM309vbDeuzAOB36GZQ)
• Left & Right (mx-md-*). Applies horizontal margins to both sides (e.g., mx-md-3, mx-md-auto).
• Left Margin (ms-md-*). Applies margin-left in standard left-to-right layouts (e.g., ms-md-4).
• Right Margin (me-md-*). Applies margin-right in standard left-to-right layouts (e.g., me-md-2). [1] (/goto?url=CAESbAHEIkXXTrq5F5OJdgRC1tSPEMIxeU2vKScFlf-efktCmOpz_zgi66t_bthh0N-X737Bv4fms7YAAuszeEzNkPkmE5jzgQm4osqpngs5dTsJX7zNw5kdjXOjXL6gpC4wM309vbDeuzAOB36GZQ), [2] (/goto?url=CAESeAHEIkXXLL54CX9DBcWdu7VvAXHdBYWeEoqQ7rQqHIZFsK6tkfYh-NgCxndq7l6KYoTr41B7CDlpdeuvjt00DtcDiafZeO5Lx2GsBrNeTy9sIsDwjd_LsuQ4Ar787lRWqDe-kVNIMERD9GehpTH7TEiJ_6yz1ijCHA)
Example:
html
<!-- Adds 1rem (size 3) left and right margin on medium screens and larger -->
<div class="mx-md-3">Content</div>

<!-- Centers a block element horizontally on medium screens and larger -->
<div class="mx-md-auto" style="width: 200px;">Centered Content</div>
Use code with caution.

Bootstrap 4 (Legacy)

If you are using an older Bootstrap 4 project, use l and r instead of s and e: [1] (/goto?url=CAESbAHEIkXXB7PSYwkGSLSlT0IEke-kZ3Wo9RhgHWtSjsflBbhN0NjDhTkira9kw0Yx8piH_eORdPVgpOzDSvRKlkaH17ERxaAmcMERGkIeyU3SmTdI62YretC9HzPYtpqoWF-BAQd4d47Uk-7oDQ), [2] (/goto?url=CAESeAHEIkXXLL54CX9DBcWdu7VvAXHdBYWeEoqQ7rQqHIZFsK6tkfYh-NgCxndq7l6KYoTr41B7CDlpdeuvjt00DtcDiafZeO5Lx2GsBrNeTy9sIsDwjd_LsuQ4Ar787lRWqDe-kVNIMERD9GehpTH7TEiJ_6yz1ijCHA)

Direction	Bootstrap 5 Class	Bootstrap 4 Class
Left & Right	mx-md-{size}	mx-md-{size}
Left only	ms-md-{size}	ml-md-{size}
Right only	me-md-{size}	mr-md-{size}


Size Values ({size})

Replace {size} with a number from 0 to 5 or auto: [1] (/goto?url=CAESbAHEIkXXTrq5F5OJdgRC1tSPEMIxeU2vKScFlf-efktCmOpz_zgi66t_bthh0N-X737Bv4fms7YAAuszeEzNkPkmE5jzgQm4osqpngs5dTsJX7zNw5kdjXOjXL6gpC4wM309vbDeuzAOB36GZQ), [2] (/goto?url=CAESeAHEIkXXLL54CX9DBcWdu7VvAXHdBYWeEoqQ7rQqHIZFsK6tkfYh-NgCxndq7l6KYoTr41B7CDlpdeuvjt00DtcDiafZeO5Lx2GsBrNeTy9sIsDwjd_LsuQ4Ar787lRWqDe-kVNIMERD9GehpTH7TEiJ_6yz1ijCHA)
• 0. 0 (removes margin)
• 1. 0.25rem (4px)
• 2. 0.5rem (8px)
• 3. 1rem (16px)
• 4. 1.5rem (24px)
• 5. 3rem (48px)
• auto. Automatic margin (commonly used for centering or pushing flex items apart) [1] (/goto?url=CAESaAHEIkXXeAUzlzfR3ALsDGOsnf_d1oKHgj6WhxHqI2vvEniolcbiiDMtxYODTGTTDTuVJhCF9BR6MDrTCIqUxkVGAjEEPich-jYXsVzwcC5xr43tHgEdBV6I90781CFQ1tCMupqtTiCS), [2] (/goto?url=CAESbAHEIkXXB7PSYwkGSLSlT0IEke-kZ3Wo9RhgHWtSjsflBbhN0NjDhTkira9kw0Yx8piH_eORdPVgpOzDSvRKlkaH17ERxaAmcMERGkIeyU3SmTdI62YretC9HzPYtpqoWF-BAQd4d47Uk-7oDQ), [3] (/goto?url=CAESbAHEIkXXTrq5F5OJdgRC1tSPEMIxeU2vKScFlf-efktCmOpz_zgi66t_bthh0N-X737Bv4fms7YAAuszeEzNkPkmE5jzgQm4osqpngs5dTsJX7zNw5kdjXOjXL6gpC4wM309vbDeuzAOB36GZQ), [4] (/goto?url=CAESeAHEIkXXLL54CX9DBcWdu7VvAXHdBYWeEoqQ7rQqHIZFsK6tkfYh-NgCxndq7l6KYoTr41B7CDlpdeuvjt00DtcDiafZeO5Lx2GsBrNeTy9sIsDwjd_LsuQ4Ar787lRWqDe-kVNIMERD9GehpTH7TEiJ_6yz1ijCHA)
You can check the official Bootstrap Spacing Documentation for more layout examples. [1] (/goto?url=CAESbAHEIkXXTrq5F5OJdgRC1tSPEMIxeU2vKScFlf-efktCmOpz_zgi66t_bthh0N-X737Bv4fms7YAAuszeEzNkPkmE5jzgQm4osqpngs5dTsJX7zNw5kdjXOjXL6gpC4wM309vbDeuzAOB36GZQ)
If you're trying to align specific elements (like centering a card or spacing out navbar items), let me know your Bootstrap version and layout setup so I can give you the exact HTML snippet.
