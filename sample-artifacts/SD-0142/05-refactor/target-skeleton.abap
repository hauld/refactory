CLASS zcl_sd_release_rule DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_sd_release_rule.
  PRIVATE SECTION.
    CONSTANTS gc_high_value TYPE wrbtr VALUE '250000'.
ENDCLASS.

CLASS zcl_sd_release_rule IMPLEMENTATION.
  METHOD if_sd_release_rule~evaluate.
    IF order-net_amount > gc_high_value.
      result-requires_approval = abap_true.
      result-approval_group =
        config->get_approval_group( sales_org = order-sales_org ).
    ENDIF.
  ENDMETHOD.
ENDCLASS.
