FORM check_credit_release.
  SELECT SINGLE * FROM knkk INTO ls_knkk
    WHERE kunnr = vbak-kunnr
      AND kkber = '1000'.

  lv_exposure = ls_knkk-skfor + ls_knkk-ssobl.

  IF vbak-netwr > 250000 OR lv_exposure > ls_knkk-klimk.
    PERFORM route_for_approval USING vbak-vbeln.
  ENDIF.

  CALL FUNCTION 'SD_ORDER_CREDIT_CHECK'
    EXPORTING
      vbeln = vbak-vbeln.
ENDFORM.

FORM route_for_approval USING iv_vbeln.
  SELECT SINGLE approver_group
    FROM zcredit_route
    INTO lv_group
    WHERE sales_org = vbak-vkorg.

  CALL FUNCTION 'Z_SEND_APPROVAL'
    EXPORTING
      vbeln = iv_vbeln
      approver_group = lv_group.
ENDFORM.
